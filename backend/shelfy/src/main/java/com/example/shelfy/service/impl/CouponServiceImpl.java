package com.example.shelfy.service.impl;

import com.example.shelfy.dto.request.CreateCouponRequest;
import com.example.shelfy.dto.request.UpdateCouponRequest;
import com.example.shelfy.dto.response.CouponResponse;
import com.example.shelfy.entity.Coupon;
import com.example.shelfy.exceptions.DuplicateResourceException;
import com.example.shelfy.exceptions.InvalidResourceException;
import com.example.shelfy.exceptions.ResourceNotFoundException;
import com.example.shelfy.repository.CouponRepository;
import com.example.shelfy.service.CouponService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class CouponServiceImpl implements CouponService {

    private final CouponRepository couponRepository;

    @Override
    public CouponResponse createCoupon(CreateCouponRequest request) {
        if (couponRepository.existsByCode(request.getCode())) {
            throw new DuplicateResourceException("Coupon already exists");
        }

        if (request.getStartDate().isAfter(request.getEndDate())) {
            throw new InvalidResourceException("Start date must be before or equal to end date");
        }

        Coupon coupon = new Coupon(
                request.getCode(),
                request.getDiscount(),
                request.getMinOrderAmount(),
                request.getStartDate(),
                request.getEndDate(),
                request.getUsageLimit()
        );

        return mapToCouponResponse(couponRepository.save(coupon));
    }

    @Override
    public CouponResponse updateCoupon(Long id, UpdateCouponRequest request) {
        Coupon existingCoupon = this.getCouponById(id);

        if (!request.getCode().equals(existingCoupon.getCode()) && couponRepository.existsByCode(request.getCode())) {
            throw new DuplicateResourceException("Coupon already exists");
        }

        if (request.getStartDate().isAfter(request.getEndDate())) {
            throw new InvalidResourceException("Start date must be before or equal to end date");
        }

        existingCoupon.setCode(request.getCode());
        existingCoupon.setDiscount(request.getDiscount());
        existingCoupon.setMinOrderAmount(request.getMinOrderAmount());
        existingCoupon.setStartDate(request.getStartDate());
        existingCoupon.setEndDate(request.getEndDate());
        existingCoupon.setUsageLimit(request.getUsageLimit());

        return mapToCouponResponse(couponRepository.save(existingCoupon));
    }

    @Override
    public CouponResponse getCoupon(Long id) {
        return mapToCouponResponse(this.getCouponById(id));
    }

    @Override
    public void deleteCoupon(Long id) {
        Coupon coupon = this.getCouponById(id);
        couponRepository.delete(coupon);
    }

    @Override
    public List<CouponResponse> getAllCoupons() {
        return couponRepository.findAllByOrderByCreatedAtDesc()
                .stream()
                .map(this::mapToCouponResponse)
                .toList();
    }

    @Override
    public Coupon getCouponById(Long id) {
        return couponRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Coupon not found"));
    }

    @Override
    public Coupon getCouponByCode(String code) {
        return couponRepository.findByCode(code)
                .orElseThrow(() -> new ResourceNotFoundException("Coupon not found"));
    }

    private CouponResponse mapToCouponResponse(Coupon coupon) {
        return new CouponResponse(
                coupon.getId(),
                coupon.getCode(),
                coupon.getDiscount(),
                coupon.getMinOrderAmount(),
                coupon.getStartDate(),
                coupon.getEndDate(),
                coupon.getUsageLimit()
        );
    }
}
