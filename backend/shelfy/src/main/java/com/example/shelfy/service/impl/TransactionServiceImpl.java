package com.example.shelfy.service.impl;

import com.example.shelfy.dto.response.PaymentResponse;
import com.example.shelfy.dto.response.TransactionResponse;
import com.example.shelfy.entity.Seller;
import com.example.shelfy.entity.Transaction;
import com.example.shelfy.entity.User;
import com.example.shelfy.repository.TransactionRepository;
import com.example.shelfy.service.SellerService;
import com.example.shelfy.service.TransactionService;
import com.example.shelfy.service.UserService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Stream;

@Service
@RequiredArgsConstructor
public class TransactionServiceImpl implements TransactionService {

    private final TransactionRepository transactionRepository;
    private final UserService userService;
    private final SellerService sellerService;

    @Override
    public List<TransactionResponse> getAllTransactionsBySeller() {
        User currentUser = userService.getCurrentUser();
        Seller seller = sellerService.getSellerByUser(currentUser);
        return transactionRepository.findBySeller_IdOrderByCreatedAtDesc(seller.getId())
                .stream()
                .map(this::mapToTransactionResponse)
                .toList();
    }

    @Override
    public PaymentResponse getTotalEarningOfSeller() {
        User currentUser = userService.getCurrentUser();
        Seller seller = sellerService.getSellerByUser(currentUser);
        List<Transaction> transactions = transactionRepository
                .findBySeller_IdOrderByCreatedAtDesc(seller.getId());

        Long totalEarning = transactions.stream().mapToLong(Transaction::getAmount).sum();
        Long lastPayment = transactions.getLast().getAmount();

        return new PaymentResponse(totalEarning, lastPayment);
    }

    private TransactionResponse mapToTransactionResponse(Transaction transaction) {
        return new TransactionResponse(
                transaction.getId(),
                transaction.getCreatedAt(),
                transaction.getCustomer().getFullName(),
                transaction.getOrder().getId(),
                transaction.getAmount()
        );
    }
}
