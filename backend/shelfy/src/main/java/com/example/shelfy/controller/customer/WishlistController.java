package com.example.shelfy.controller.customer;

import com.example.shelfy.dto.request.AddToItemWishlistRequest;
import com.example.shelfy.dto.response.WishlistItemResponse;
import com.example.shelfy.service.WishlistService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/wishlists")
@RequiredArgsConstructor
public class WishlistController {

    private final WishlistService wishlistService;

    @PostMapping("/{productId}")
    public ResponseEntity<WishlistItemResponse> addItemToWishlistHandler(
            @PathVariable Long productId, @RequestBody @Valid AddToItemWishlistRequest request) {
        WishlistItemResponse response = wishlistService.addItemToWishlist(productId, request);
        return ResponseEntity.status(HttpStatus.CREATED).body(response);
    }

    @DeleteMapping("/{wishlistItemId}")
    public ResponseEntity<Void> removeItemFromWishlistHandler(@PathVariable Long wishlistItemId) {
        wishlistService.removeItemFromWishlist(wishlistItemId);
        return ResponseEntity.noContent().build();
    }

    @GetMapping("/all")
    public ResponseEntity<List<WishlistItemResponse>> getAllWishlistItemsHandler() {
        List<WishlistItemResponse> response = wishlistService.getAllWishlistItems();
        return ResponseEntity.ok(response);
    }

    @GetMapping("/{productId}/check")
    public ResponseEntity<Boolean> checkIsProductInWishlistHandler(@PathVariable Long productId) {
        Boolean response = wishlistService.isProductInWishlist(productId);
        return ResponseEntity.ok(response);
    }
}
