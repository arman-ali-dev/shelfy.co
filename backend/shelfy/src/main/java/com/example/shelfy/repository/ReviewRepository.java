package com.example.shelfy.repository;

import com.example.shelfy.entity.Review;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface ReviewRepository extends JpaRepository<Review, Long> {
    List<Review> findByProduct_IdOrderByCreatedAtDesc(Long productId);

    List<Review> findByProduct_Id(Long productId);
}
