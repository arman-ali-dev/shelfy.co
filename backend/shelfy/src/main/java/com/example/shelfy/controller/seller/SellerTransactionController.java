package com.example.shelfy.controller.seller;

import com.example.shelfy.dto.response.PaymentResponse;
import com.example.shelfy.dto.response.TransactionResponse;
import com.example.shelfy.service.TransactionService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/seller/transactions")
@RequiredArgsConstructor
public class SellerTransactionController {

    private final TransactionService transactionService;

    @GetMapping("/all")
    public ResponseEntity<List<TransactionResponse>> getAllTransactionsHandler() {
        List<TransactionResponse> response = transactionService.getAllTransactionsBySeller();
        return ResponseEntity.ok(response);
    }

    @GetMapping("/total-earning")
    public ResponseEntity<PaymentResponse> getTotalEarningHandler() {
        PaymentResponse response = transactionService.getTotalEarningOfSeller();
        return ResponseEntity.ok(response);
    }
}
