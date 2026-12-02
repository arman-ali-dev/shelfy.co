package com.example.shelfy.service;

import com.example.shelfy.entity.Variant;

public interface VariantService {
    Variant getVariant(Long id, Long productId);
}
