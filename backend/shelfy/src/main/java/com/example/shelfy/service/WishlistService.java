package com.example.shelfy.service;

import com.example.shelfy.dto.request.AddItemToWishlistRequest;
import com.example.shelfy.dto.request.RemoveItemToWishlistRequest;
import com.example.shelfy.dto.response.WishlistItemResponse;
import com.example.shelfy.entity.User;
import com.example.shelfy.entity.Wishlist;

import java.util.List;

public interface WishlistService {
    void createWishlist(User user);

    WishlistItemResponse addItemToWishlist(Long productId);

    void removeItemFromWishlist(Long productId);

    List<WishlistItemResponse> getAllWishlistItems();

    boolean isProductInWishlist(Long productId);

    Wishlist getWishlistByUser(User user);
}
