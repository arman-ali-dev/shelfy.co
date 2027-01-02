package com.example.shelfy.dto.response;

import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.Setter;

import java.time.LocalDateTime;

@Getter
@Setter
@AllArgsConstructor
public class TransactionResponse {
    private Long id;
    private LocalDateTime createdAt;
    private String customerName;
    private Long orderId;
    private Long amount;
}
