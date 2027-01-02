package com.example.shelfy.controller.customer;

import com.example.shelfy.dto.request.CheckoutRequest;
import com.example.shelfy.dto.response.CheckoutResponse;
import com.example.shelfy.dto.response.OrderResponse;
import com.example.shelfy.service.OrderService;
import com.example.shelfy.service.PaymentService;
import com.stripe.exception.StripeException;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/orders")
@RequiredArgsConstructor
public class OrderController {

    private final OrderService orderService;
    private final PaymentService paymentService;

    @PostMapping("/checkout")
    public ResponseEntity<CheckoutResponse> createOrderHandler(@RequestBody @Valid CheckoutRequest request)
            throws StripeException {
        CheckoutResponse response = orderService.createOrder(request);
        return ResponseEntity.status(HttpStatus.CREATED).body(response);
    }

    @GetMapping("/{orderId}/confirm")
    public ResponseEntity<Boolean> checkOrderConfirmation(@PathVariable Long orderId) throws StripeException {
        boolean response = paymentService.confirm(orderId);
        return ResponseEntity.ok(response);
    }

    @PutMapping("/{orderId}/cancel")
    public ResponseEntity<Void> cancelOrderHandler(@PathVariable Long orderId) {
        orderService.cancelOrder(orderId);
        return ResponseEntity.noContent().build();
    }

    @GetMapping("/all")
    public ResponseEntity<List<OrderResponse>> getOrdersHandler() {
        List<OrderResponse> response = orderService.getOrders();
        return ResponseEntity.ok(response);
    }

    @GetMapping("/{orderId}/{orderItemId}")
    public ResponseEntity<OrderResponse> getOrderDetailsHandler(@PathVariable Long orderId,
                                                                @PathVariable Long orderItemId) {
        OrderResponse response = orderService.getOrderDetails(orderId, orderItemId);
        return ResponseEntity.ok(response);
    }
}
