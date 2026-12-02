package com.example.shelfy.repository;

import com.example.shelfy.entity.Variant;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface VariantRepository extends JpaRepository<Variant, Long> {
    Optional<Variant> findByIdAndProduct_Id(Long id, Long productId);
}
