package com.example.shelfy.dto.response;

import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.Setter;

import java.time.LocalDateTime;

@Getter
@Setter
@AllArgsConstructor
public class OrderItemResponse {
    private Long id;
    private Long productId;
    private String productName;
    private String productDescription;
    private String productImage;
    private Long variantId;
    private String color;
    private String size;
    private int quantity;
    private Long orderId;
    private Long totalAmount;
    private LocalDateTime createdAt;
}
