package com.example.shelfy.repository;

import com.example.shelfy.entity.Order;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface OrderRepository extends JpaRepository<Order, Long> {
    List<Order> findByUser_IdOrderByCreatedAtDesc(Long userId);

    List<Order> findBySeller_IdOrderByCreatedAtDesc(Long userId);
}
