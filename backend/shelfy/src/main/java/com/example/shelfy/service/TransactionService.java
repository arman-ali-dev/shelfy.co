package com.example.shelfy.service;

import com.example.shelfy.dto.response.PaymentResponse;
import com.example.shelfy.dto.response.TransactionResponse;

import java.util.List;

public interface TransactionService {
    List<TransactionResponse> getAllTransactionsBySeller();

    PaymentResponse getTotalEarningOfSeller();
}
