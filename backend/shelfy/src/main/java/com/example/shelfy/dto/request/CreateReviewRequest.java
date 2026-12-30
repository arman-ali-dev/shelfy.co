package com.example.shelfy.dto.request;

import jakarta.validation.constraints.*;
import lombok.Getter;
import lombok.Setter;

import java.util.List;

@Getter
@Setter
public class CreateReviewRequest {
    @NotNull(message = "Rating is required")
    @DecimalMin(value = "1.0", message = "Rating must be at least 1")
    @DecimalMax(value = "5.0", message = "Rating cannot be more than 5")
    private Double ratingValue;

    @NotBlank(message = "Comment is required")
    @Size(min = 3, max = 1000, message = "Comment must be between 3 and 1000 characters")
    private String comment;

    @Size(max = 5, message = "Maximum 5 images are allowed")
    private List<@NotBlank(message = "Image URL cannot be blank") String> images;
}
