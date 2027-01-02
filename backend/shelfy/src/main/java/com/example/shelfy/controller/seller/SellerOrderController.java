package com.example.shelfy.controller.seller;

import com.example.shelfy.dto.response.OrderResponse;
import com.example.shelfy.enums.OrderStatus;
import com.example.shelfy.service.OrderService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/seller/orders")
@RequiredArgsConstructor
public class SellerOrderController {

    private final OrderService orderService;

    @GetMapping("/all")
    public ResponseEntity<List<OrderResponse>> getOrdersHandler() {
        List<OrderResponse> response = orderService.getOrderBySeller();
        return ResponseEntity.ok(response);
    }

    @PatchMapping("/{orderId}/status")
    public ResponseEntity<Void> updateStatusHandler(@PathVariable Long orderId,
                                                    @RequestParam("status") String status) {
        orderService.updateStatus(orderId, OrderStatus.valueOf(status));
        return ResponseEntity.noContent().build();
    }
}
