package com.example.shelfy.service;

import com.example.shelfy.dto.request.AddToItemWishlistRequest;
import com.example.shelfy.dto.response.WishlistItemResponse;
import com.example.shelfy.entity.User;
import com.example.shelfy.entity.Wishlist;

import java.util.List;

public interface WishlistService {
    void createWishlist(User user);

    WishlistItemResponse addItemToWishlist(Long productId, AddToItemWishlistRequest request);

    void removeItemFromWishlist(Long wishlistItemId);

    List<WishlistItemResponse> getAllWishlistItems();

    boolean isProductInWishlist(Long productId);

    Wishlist getWishlistByUser(User user);
}
