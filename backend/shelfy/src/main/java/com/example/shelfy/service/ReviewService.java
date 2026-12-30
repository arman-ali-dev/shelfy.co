package com.example.shelfy.service;

import com.example.shelfy.dto.request.CreateReviewRequest;
import com.example.shelfy.dto.request.UpdateReviewRequest;
import com.example.shelfy.dto.response.ReviewResponse;
import com.example.shelfy.entity.Review;

import java.util.List;

public interface ReviewService {
    ReviewResponse createReview(Long productId, CreateReviewRequest request);

    ReviewResponse updateReview(Long reviewId, UpdateReviewRequest request);

    List<ReviewResponse> getReviewsByProduct(Long productId);

    void deleteReview(Long id);

    Double getAverageRatingForProduct(Long productId);

    Review getReviewById(Long id);
}
