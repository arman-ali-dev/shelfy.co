package com.example.shelfy.controller.customer;

import com.example.shelfy.dto.request.CreateReviewRequest;
import com.example.shelfy.dto.request.UpdateReviewRequest;
import com.example.shelfy.dto.response.ReviewResponse;
import com.example.shelfy.service.ReviewService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/reviews")
@RequiredArgsConstructor
public class ReviewController {

    private final ReviewService reviewService;

    @PostMapping("/{productId}")
    public ResponseEntity<ReviewResponse> createReviewHandler(
            @PathVariable Long productId, @RequestBody @Valid CreateReviewRequest reviewRequest) {
        ReviewResponse response = reviewService.createReview(productId, reviewRequest);
        return ResponseEntity.status(HttpStatus.CREATED).body(response);
    }

    @PutMapping("/{productId}")
    public ResponseEntity<ReviewResponse> updateReviewHandler(
            @PathVariable Long productId, @RequestBody @Valid UpdateReviewRequest reviewRequest) {
        ReviewResponse response = reviewService.updateReview(productId, reviewRequest);
        return ResponseEntity.ok(response);
    }

    @GetMapping("/{productId}/all")
    public ResponseEntity<List<ReviewResponse>> getReviewsByProductHandler(@PathVariable Long productId) {
        List<ReviewResponse> response = reviewService.getReviewsByProduct(productId);
        return ResponseEntity.ok(response);
    }

    @DeleteMapping("/{productId}")
    public ResponseEntity<Void> deleteReviewHandler(@PathVariable Long productId) {
        reviewService.deleteReview(productId);
        return ResponseEntity.noContent().build();
    }

    @GetMapping("/{productId}/avg-rating")
    public ResponseEntity<Double> getAverageRatingHandler(@PathVariable Long productId) {
        Double response = reviewService.getAverageRatingForProduct(productId);
        return ResponseEntity.ok(response);
    }
}
