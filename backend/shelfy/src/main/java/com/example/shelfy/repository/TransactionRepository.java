package com.example.shelfy.repository;

import com.example.shelfy.entity.Transaction;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface TransactionRepository extends JpaRepository<Transaction, Long> {
    List<Transaction> findBySeller_IdOrderByCreatedAtDesc(Long sellerId);
}
