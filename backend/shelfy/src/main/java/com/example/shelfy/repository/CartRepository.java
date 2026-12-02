package com.example.shelfy.repository;

import com.example.shelfy.entity.Cart;
import com.example.shelfy.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface CartRepository extends JpaRepository<Cart, Long> {
    Optional<Cart> findByUser(User user);
}
