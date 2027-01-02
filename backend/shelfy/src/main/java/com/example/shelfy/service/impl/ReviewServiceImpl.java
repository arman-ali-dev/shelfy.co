package com.example.shelfy.service.impl;

import com.example.shelfy.dto.request.CreateReviewRequest;
import com.example.shelfy.dto.request.UpdateReviewRequest;
import com.example.shelfy.dto.response.ReviewResponse;
import com.example.shelfy.entity.Product;
import com.example.shelfy.entity.Review;
import com.example.shelfy.entity.User;
import com.example.shelfy.exceptions.ResourceNotFoundException;
import com.example.shelfy.exceptions.UnauthorizedAccessException;
import com.example.shelfy.repository.ReviewRepository;
import com.example.shelfy.service.ProductService;
import com.example.shelfy.service.ReviewService;
import com.example.shelfy.service.UserService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class ReviewServiceImpl implements ReviewService {

    private final ReviewRepository reviewRepository;
    private final UserService userService;
    private final ProductService productService;

    @Override
    public ReviewResponse createReview(Long productId, CreateReviewRequest request) {
        User currentUser = userService.getCurrentUser();
        Product product = productService.getProductById(productId);

        Review review = new Review(
                currentUser,
                product,
                request.getRatingValue(),
                request.getComment(),
                request.getImages());

        return mapToReviewResponse(reviewRepository.save(review));
    }

    @Override
    public ReviewResponse updateReview(Long reviewId, UpdateReviewRequest request) {
        User currentUser = userService.getCurrentUser();
        Review existingReview = this.getReviewById(reviewId);

        if (!currentUser.getId().equals(existingReview.getUser().getId())) {
            throw new UnauthorizedAccessException("You're not authorized to update this review");
        }

        existingReview.setRatingValue(request.getRatingValue());
        existingReview.setComment(request.getComment());
        existingReview.getImages().clear();
        existingReview.setImages(request.getImages());

        return mapToReviewResponse(reviewRepository.save(existingReview));
    }

    @Override
    public List<ReviewResponse> getReviewsByProduct(Long productId) {
        return reviewRepository.findByProduct_IdOrderByCreatedAtDesc(productId)
                .stream()
                .map(this::mapToReviewResponse)
                .toList();
    }

    @Override
    public void deleteReview(Long id) {
        User currentUser = userService.getCurrentUser();
        Review review = this.getReviewById(id);

        if (!currentUser.getId().equals(review.getUser().getId())) {
            throw new UnauthorizedAccessException("You're not authorized to delete this review");
        }

        reviewRepository.delete(review);
    }

    @Override
    public Double getAverageRatingForProduct(Long productId) {
        return reviewRepository.findByProduct_Id(productId)
                .stream()
                .mapToDouble(Review::getRatingValue)
                .average()
                .orElse(0.0);
    }

    @Override
    public Review getReviewById(Long id) {
        return reviewRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Review not found"));
    }

    private ReviewResponse mapToReviewResponse(Review review) {
        return new ReviewResponse(
                review.getId(),
                review.getRatingValue(),
                review.getComment(),
                review.getImages(),
                review.getUser().getId(),
                review.getUser().getFullName(),
                review.getUser().getProfileImage()
        );
    }
}
