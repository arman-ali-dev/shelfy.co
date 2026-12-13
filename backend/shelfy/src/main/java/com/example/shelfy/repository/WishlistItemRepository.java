package com.example.shelfy.repository;

import com.example.shelfy.entity.Product;
import com.example.shelfy.entity.Variant;
import com.example.shelfy.entity.Wishlist;
import com.example.shelfy.entity.WishlistItem;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface WishlistItemRepository extends JpaRepository<WishlistItem, Long> {
    boolean existsByWishlistAndProduct(Wishlist wishlist, Product product);

    Optional<WishlistItem> findByWishlistAndProduct(Wishlist wishlist, Product product);
}
