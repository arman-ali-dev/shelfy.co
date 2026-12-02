package com.example.shelfy.service;

import com.example.shelfy.dto.request.AddItemToCartRequest;
import com.example.shelfy.dto.request.CartResponse;
import com.example.shelfy.dto.request.UpdateCartItemQuantityRequest;
import com.example.shelfy.dto.response.CartItemResponse;
import com.example.shelfy.entity.Cart;
import com.example.shelfy.entity.CartItem;
import com.example.shelfy.entity.User;

public interface CartService {
    void createCart(User user);

    CartItemResponse addItemToCart(Long productId, AddItemToCartRequest request);

    void removeItemFromCart(Long cartItemId);

    CartItemResponse updateItemQuantity(Long cartItemId, UpdateCartItemQuantityRequest request);

    CartResponse getCart();

    CartItem getCartItemById(Long cartItemId);

    Cart getCartByUser(User user);
}
