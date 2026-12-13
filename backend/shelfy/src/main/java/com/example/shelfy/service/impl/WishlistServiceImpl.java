package com.example.shelfy.service.impl;

import com.example.shelfy.dto.request.AddItemToWishlistRequest;
import com.example.shelfy.dto.request.RemoveItemToWishlistRequest;
import com.example.shelfy.dto.response.CategoryResponse;
import com.example.shelfy.dto.response.ProductResponse;
import com.example.shelfy.dto.response.VariantResponse;
import com.example.shelfy.dto.response.WishlistItemResponse;
import com.example.shelfy.entity.*;
import com.example.shelfy.exceptions.DuplicateResourceException;
import com.example.shelfy.exceptions.ResourceNotFoundException;
import com.example.shelfy.exceptions.UnauthorizedAccessException;
import com.example.shelfy.repository.WishlistItemRepository;
import com.example.shelfy.repository.WishlistRepository;
import com.example.shelfy.service.ProductService;
import com.example.shelfy.service.UserService;
import com.example.shelfy.service.VariantService;
import com.example.shelfy.service.WishlistService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Set;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class WishlistServiceImpl implements WishlistService {

    private final WishlistRepository wishlistRepository;
    private final ProductService productService;
    private final UserService userService;
    private final VariantService variantService;
    private final WishlistItemRepository wishlistItemRepository;

    @Override
    public void createWishlist(User user) {
        Wishlist wishlist = new Wishlist();
        wishlist.setUser(user);
        wishlistRepository.save(wishlist);
    }

    @Override
    public WishlistItemResponse addItemToWishlist(Long productId) {
        User currentUser = userService.getCurrentUser();
        Product product = productService.getProductById(productId);
        Wishlist wishlist = this.getWishlistByUser(currentUser);

        if (wishlistItemRepository.existsByWishlistAndProduct(wishlist, product)) {
            throw new DuplicateResourceException("Already added to wishlist");
        }

        WishlistItem wishlistItem = new WishlistItem(wishlist, product);
        wishlist.getWishlistItems().add(wishlistItem);
        Wishlist savedWishlist = wishlistRepository.save(wishlist);

        WishlistItem savedWishlistItem = savedWishlist.getWishlistItems()
                .stream()
                .filter(a -> a.getProduct().getId().equals(productId))
                .findFirst()
                .orElseThrow();

        return mapToWishlistItemResponse(savedWishlistItem);
    }

    @Override
    public void removeItemFromWishlist(Long productId) {
        User currentUser = userService.getCurrentUser();
        Wishlist wishlist = this.getWishlistByUser(currentUser);
        Product product = productService.getProductById(productId);
        WishlistItem wishlistItem = wishlistItemRepository.findByWishlistAndProduct(wishlist, product)
                .orElseThrow(() -> new ResourceNotFoundException("Wishlist item not found"));

        if (!currentUser.getId().equals(wishlist.getUser().getId())) {
            throw new UnauthorizedAccessException("You're not authorized to remove this item");
        }

        Set<WishlistItem> newWishlistItems = wishlist.getWishlistItems()
                .stream()
                .filter(elem -> !elem.getId().equals(wishlistItem.getId()))
                .collect(Collectors.toSet());

        wishlist.getWishlistItems().clear();
        wishlist.getWishlistItems().addAll(newWishlistItems);
        wishlistRepository.save(wishlist);
    }

    @Override
    public List<WishlistItemResponse> getAllWishlistItems() {
        User currentUser = userService.getCurrentUser();
        Wishlist wishlist = this.getWishlistByUser(currentUser);

        return wishlist.getWishlistItems()
                .stream()
                .map(this::mapToWishlistItemResponse)
                .toList();
    }

    @Override
    public boolean isProductInWishlist(Long productId) {
        User currentUser = userService.getCurrentUser();
        Wishlist wishlist = this.getWishlistByUser(currentUser);
        Product product = productService.getProductById(productId);
        return wishlistItemRepository.existsByWishlistAndProduct(wishlist, product);
    }

    @Override
    public Wishlist getWishlistByUser(User user) {
        return wishlistRepository.findByUser(user)
                .orElseThrow(() -> new ResourceNotFoundException("Wishlist not found"));
    }


    private WishlistItemResponse mapToWishlistItemResponse(WishlistItem wishlistItem) {
        return new WishlistItemResponse(
                wishlistItem.getId(),
                new ProductResponse(
                        wishlistItem.getProduct().getId(),
                        wishlistItem.getProduct().getName(),
                        wishlistItem.getProduct().getDescription(),
                        new CategoryResponse(
                                wishlistItem.getProduct().getCategory().getId(),
                                wishlistItem.getProduct().getCategory().getName(),
                                wishlistItem.getProduct().getCategory().getDescription(),
                                wishlistItem.getProduct().getCategory().getImage(),
                                wishlistItem.getProduct()
                                        .getCategory()
                                        .getParentCategory() == null ? null :
                                        wishlistItem.getProduct().getCategory().getParentCategory().getId()),
                        wishlistItem.getProduct().getVariants()
                                .stream()
                                .map(this::mapToVariantResponse)
                                .collect(Collectors.toSet()),
                        wishlistItem.getProduct().isBestSeller()
                ));
    }

    private VariantResponse mapToVariantResponse(Variant variant) {
        return new VariantResponse(
                variant.getId(),
                variant.getImages(),
                variant.getMrpPrice(),
                variant.getSellingPrice(),
                variant.getDiscount(),
                variant.getStock(),
                variant.getColor(),
                variant.getSize(),
                variant.getSpecifications(),
                variant.getKeyFeatures()
        );
    }


}
