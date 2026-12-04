package com.example.shelfy.service;

import com.example.shelfy.dto.request.CreateCouponRequest;
import com.example.shelfy.dto.request.UpdateCouponRequest;
import com.example.shelfy.dto.response.CouponResponse;
import com.example.shelfy.entity.Coupon;

import java.util.List;

public interface CouponService {
    CouponResponse createCoupon(CreateCouponRequest request);

    CouponResponse updateCoupon(Long id, UpdateCouponRequest request);

    CouponResponse getCoupon(Long id);

    void deleteCoupon(Long id);

    List<CouponResponse> getAllCoupons();

    Coupon getCouponById(Long id);

    Coupon getCouponByCode(String code);
}
