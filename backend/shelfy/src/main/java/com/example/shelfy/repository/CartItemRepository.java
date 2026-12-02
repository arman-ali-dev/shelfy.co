package com.example.shelfy.repository;

import com.example.shelfy.entity.*;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface CartItemRepository extends JpaRepository<CartItem, Long> {
    Optional<CartItem> findByCartAndProductAndVariant(Cart cart, Product product, Variant variant);

    boolean existsByCart(Cart cart);
}
