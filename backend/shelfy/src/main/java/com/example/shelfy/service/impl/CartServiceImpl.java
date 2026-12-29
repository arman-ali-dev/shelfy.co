package com.example.shelfy.service.impl;

import com.example.shelfy.dto.request.AddItemToCartRequest;
import com.example.shelfy.dto.request.CartResponse;
import com.example.shelfy.dto.request.UpdateCartItemQuantityRequest;
import com.example.shelfy.dto.response.CartItemResponse;
import com.example.shelfy.dto.response.VariantResponse;
import com.example.shelfy.entity.*;
import com.example.shelfy.exceptions.ResourceNotFoundException;
import com.example.shelfy.exceptions.UnauthorizedAccessException;
import com.example.shelfy.repository.CartItemRepository;
import com.example.shelfy.repository.CartRepository;
import com.example.shelfy.service.CartService;
import com.example.shelfy.service.ProductService;
import com.example.shelfy.service.UserService;
import com.example.shelfy.service.VariantService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.HashSet;
import java.util.Optional;
import java.util.Set;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class CartServiceImpl implements CartService {

    private final CartRepository cartRepository;
    private final UserService userService;
    private final ProductService productService;
    private final VariantService variantService;
    private final CartItemRepository cartItemRepository;

    @Override
    public void createCart(User user) {
        Cart cart = new Cart();
        cart.setUser(user);
        cart.setSubTotalPrice(0L);
        cart.setTotalPrice(0L);
        cart.setDiscount(0.0);
        cartRepository.save(cart);
    }

    @Override
    @Transactional
    public CartItemResponse addItemToCart(Long productId, AddItemToCartRequest request) {
        User currentUser = userService.getCurrentUser();
        Product product = productService.getProductById(productId);
        Variant variant = variantService.getVariant(request.getVariantId(), productId);
        Cart cart = this.getCartByUser(currentUser);

        Optional<CartItem> existingCartItem =
                cartItemRepository.findByCartAndProductAndVariant(cart, product, variant);

        Set<CartItem> newCartItems = new HashSet<>(cart.getCartItems());

        if (existingCartItem.isPresent()) {
            CartItem cartItem = existingCartItem.get();
            cartItem.setQuantity(cartItem.getQuantity() + request.getQuantity());
            cartItem.setTotalPrice(cartItem.getTotalPrice() + variant.getSellingPrice() * request.getQuantity());

            newCartItems = newCartItems
                    .stream()
                    .map(item -> item.getId().equals(cartItem.getId()) ? cartItem : item)
                    .collect(Collectors.toSet());
        } else {
            CartItem cartItem = new CartItem(
                    cart,
                    product,
                    variant,
                    request.getQuantity(),
                    variant.getSellingPrice() * request.getQuantity()
            );
            newCartItems.add(cartItem);
        }

        cart.getCartItems().clear();
        cart.getCartItems().addAll(newCartItems);
        cart.setSubTotalPrice(cart.getSubTotalPrice() + variant.getSellingPrice() * request.getQuantity());
        cart.setTotalPrice(cart.getTotalPrice() + variant.getMrpPrice() * request.getQuantity());
        cart.setDiscount((double) (cart.getTotalPrice() - cart.getSubTotalPrice()) * 100 / cart.getTotalPrice());

        Cart savedCart = cartRepository.save(cart);

        CartItem savedCartItem = savedCart.getCartItems()
                .stream()
                .filter(item -> item.getCart().getId().equals(cart.getId()) &&
                        item.getProduct().getId().equals(product.getId()) &&
                        item.getVariant().getId().equals(variant.getId()))
                .findFirst()
                .orElseThrow(() -> new ResourceNotFoundException("Cart item not found"));

        return mapToCartItemResponse(savedCartItem);
    }

    @Override
    @Transactional
    public void removeItemFromCart(Long cartItemId) {
        User currentUser = userService.getCurrentUser();
        Cart cart = this.getCartByUser(currentUser);
        CartItem cartItem = this.getCartItemById(cartItemId);

        if (!cartItemRepository.existsByCart(cart)) {
            throw new UnauthorizedAccessException("You're not authorized to remove this item");
        }

        Set<CartItem> newCartItems = cart.getCartItems()
                .stream()
                .filter(item -> !item.getId().equals(cartItem.getId()))
                .collect(Collectors.toSet());

        cart.getCartItems().clear();
        cart.getCartItems().addAll(newCartItems);

        cart.setSubTotalPrice(cart.getSubTotalPrice() -
                (cartItem.getVariant().getSellingPrice() * cartItem.getQuantity()));
        cart.setTotalPrice(cart.getTotalPrice() -
                (cartItem.getVariant().getMrpPrice() * cartItem.getQuantity()));

        if (cart.getCartItems().isEmpty()) {
            cart.setDiscount(0.0);
        } else {
            cart.setDiscount((double)
                    (cart.getTotalPrice() - cart.getSubTotalPrice()) * 100 / cart.getTotalPrice());
        }

        cartRepository.save(cart);
    }

    @Override
    @Transactional
    public CartItemResponse updateItemQuantity(Long cartItemId, UpdateCartItemQuantityRequest request) {
        User currentUser = userService.getCurrentUser();
        Cart cart = this.getCartByUser(currentUser);
        CartItem cartItem = this.getCartItemById(cartItemId);

        if (!cartItemRepository.existsByCart(cart)) {
            throw new UnauthorizedAccessException("You're not authorized to remove this item");
        }

        cartItem.setQuantity(request.getQuantity());
        cartItem.setTotalPrice(cartItem.getVariant().getSellingPrice() * request.getQuantity());

        Set<CartItem> newCartItems = cart.getCartItems()
                .stream()
                .map(item -> item.getId().equals(cartItemId) ? cartItem : item)
                .collect(Collectors.toSet());

        cart.getCartItems().clear();
        cart.getCartItems().addAll(newCartItems);

        Long subTotal = cart.getCartItems()
                .stream()
                .mapToLong(item -> item.getVariant().getSellingPrice() * item.getQuantity())
                .sum();

        Long total = cart.getCartItems()
                .stream()
                .mapToLong(item -> item.getVariant().getMrpPrice() * item.getQuantity())
                .sum();

        cart.setSubTotalPrice(subTotal);
        cart.setTotalPrice(total);
        cart.setDiscount((double) (total - subTotal) * 100 / total);

        cartRepository.save(cart);

        return mapToCartItemResponse(cartItem);
    }

    @Override
    public CartResponse getCart() {
        User currentUser = userService.getCurrentUser();
        return mapToCartResponse(getCartByUser(currentUser));
    }

    @Override
    public CartItem getCartItemById(Long cartItemId) {
        return cartItemRepository.findById(cartItemId)
                .orElseThrow(() -> new ResourceNotFoundException("Cart item not found"));
    }

    @Override
    public Cart getCartByUser(User user) {
        return cartRepository.findByUser(user)
                .orElseThrow(() -> new ResourceNotFoundException("Cart not found"));
    }

    private CartItemResponse mapToCartItemResponse(CartItem cartItem) {
        return new CartItemResponse(
                cartItem.getId(),
                cartItem.getProduct().getId(),
                cartItem.getProduct().getName(),
                cartItem.getProduct().getDescription(),
                new VariantResponse(
                        cartItem.getVariant().getId(),
                        cartItem.getVariant().getImages(),
                        cartItem.getVariant().getMrpPrice(),
                        cartItem.getVariant().getSellingPrice(),
                        cartItem.getVariant().getDiscount(),
                        cartItem.getVariant().getStock(),
                        cartItem.getVariant().getColor(),
                        cartItem.getVariant().getSize(),
                        cartItem.getVariant().getSpecifications(),
                        cartItem.getVariant().getKeyFeatures()
                ),
                cartItem.getQuantity(),
                cartItem.getTotalPrice()
        );
    }

    private CartResponse mapToCartResponse(Cart cart) {
        return new CartResponse(
                cart.getId(),
                cart.getCartItems()
                        .stream()
                        .map(this::mapToCartItemResponse)
                        .toList(),
                cart.getSubTotalPrice(),
                cart.getTotalPrice(),
                cart.getDiscount()
        );
    }
}
