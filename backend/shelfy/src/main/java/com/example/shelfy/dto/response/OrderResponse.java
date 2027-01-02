package com.example.shelfy.dto.response;

import com.example.shelfy.enums.OrderStatus;
import com.example.shelfy.enums.PaymentStatus;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.Setter;

import java.time.LocalDateTime;
import java.util.Set;

@Getter
@Setter
@AllArgsConstructor
public class OrderResponse {
    private Long id;
    private Long userId;
    private String userName;
    private Long sellerId;
    private String sellerName;
    private String businessName;
    private AddressResponse addressResponse;
    private String deliveryAddress;
    private Set<OrderItemResponse> orderItems;
    private OrderStatus status;
    private Long totalAmount;
    private PaymentStatus paymentStatus;
    private LocalDateTime deliverDateTime;
    private LocalDateTime createdAt;
}
