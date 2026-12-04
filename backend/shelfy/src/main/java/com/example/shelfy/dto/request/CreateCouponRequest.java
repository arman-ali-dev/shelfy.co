package com.example.shelfy.dto.request;

import jakarta.validation.constraints.*;
import lombok.Getter;
import lombok.Setter;

import java.time.LocalDateTime;

@Getter
@Setter
public class CreateCouponRequest {
    @NotBlank(message = "Code cannot be blank")
    @Size(max = 20, message = "Code cannot exceed 20 characters")
    private String code;

    @NotNull(message = "Discount cannot be null")
    @DecimalMin(value = "0.0", message = "Discount cannot be less than 0")
    @DecimalMax(value = "100.0", message = "Discount cannot exceed 100")
    private Double discount;

    @NotNull(message = "Min order amount cannot be null")
    @Positive(message = "Min order amount must be greater than zero")
    private Long minOrderAmount;

    @NotNull(message = "State date cannot be null")
    private LocalDateTime startDate;

    @NotNull(message = "End date cannot be null")
    private LocalDateTime endDate;

    @NotNull(message = "Usage limit cannot be null")
    @Positive(message = "Usage limit must be greater than zero")
    private Long usageLimit;
}
