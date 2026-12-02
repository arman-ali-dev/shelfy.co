package com.example.shelfy.controller.customer;

import com.example.shelfy.dto.request.AddItemToCartRequest;
import com.example.shelfy.dto.request.CartResponse;
import com.example.shelfy.dto.request.UpdateCartItemQuantityRequest;
import com.example.shelfy.dto.response.CartItemResponse;
import com.example.shelfy.service.CartService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/carts")
@RequiredArgsConstructor
public class CartController {

    private final CartService cartService;

    @PostMapping("/add/{productId}")
    public ResponseEntity<CartItemResponse> addItemToCartHandler(
            @PathVariable Long productId, @RequestBody @Valid AddItemToCartRequest request) {
        CartItemResponse response = cartService.addItemToCart(productId, request);
        return ResponseEntity.status(HttpStatus.CREATED).body(response);
    }

    @DeleteMapping("/remove/{cartItemId}")
    public ResponseEntity<Void> removeItemFromCartHandler(@PathVariable Long cartItemId) {
        cartService.removeItemFromCart(cartItemId);
        return ResponseEntity.noContent().build();
    }

    @GetMapping
    public ResponseEntity<CartResponse> getCartHandler() {
        CartResponse response = cartService.getCart();
        return ResponseEntity.ok(response);
    }

    @PatchMapping("/{cartItemId}")
    public ResponseEntity<CartItemResponse> getCartHandler(
            @PathVariable Long cartItemId, @RequestBody @Valid UpdateCartItemQuantityRequest request) {
        CartItemResponse response = cartService.updateItemQuantity(cartItemId, request);
        return ResponseEntity.ok(response);
    }
}
