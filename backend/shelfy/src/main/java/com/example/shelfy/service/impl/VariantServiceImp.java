package com.example.shelfy.service.impl;

import com.example.shelfy.entity.Variant;
import com.example.shelfy.exceptions.ResourceNotFoundException;
import com.example.shelfy.repository.VariantRepository;
import com.example.shelfy.service.VariantService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class VariantServiceImp implements VariantService {

    private final VariantRepository variantRepository;

    @Override
    public Variant getVariant(Long id, Long productId) {
        return variantRepository.findByIdAndProduct_Id(id, productId)
                .orElseThrow(() -> new ResourceNotFoundException("Variant not found"));
    }
}
