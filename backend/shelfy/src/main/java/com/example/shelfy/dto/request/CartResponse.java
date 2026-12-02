package com.example.shelfy.dto.request;

import com.example.shelfy.dto.response.CartItemResponse;

import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.Setter;

import java.util.List;

@Getter
@Setter
@AllArgsConstructor
public class CartResponse {
    private Long id;
    private List<CartItemResponse> cartItems;
    private Long subTotalPrice;
    private Long totalPrice;
    private Double discount;
}
