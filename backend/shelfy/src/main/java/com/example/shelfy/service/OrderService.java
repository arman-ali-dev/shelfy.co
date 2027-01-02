package com.example.shelfy.service;

import com.example.shelfy.dto.request.CheckoutRequest;
import com.example.shelfy.dto.response.CheckoutResponse;
import com.example.shelfy.dto.response.OrderResponse;
import com.example.shelfy.entity.Order;
import com.example.shelfy.enums.OrderStatus;
import com.stripe.exception.StripeException;

import java.util.List;

public interface OrderService {
    Order getOrderById(Long id);

    CheckoutResponse createOrder(CheckoutRequest request) throws StripeException;

    void cancelOrder(Long orderId);

    List<OrderResponse> getOrders();

    List<OrderResponse> getOrderBySeller();

    OrderResponse getOrderDetails(Long orderId, Long orderItemId);

    void updateStatus(Long orderId, OrderStatus status);
}
