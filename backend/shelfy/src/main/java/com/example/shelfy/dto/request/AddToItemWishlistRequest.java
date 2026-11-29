package com.example.shelfy.dto.request;

import jakarta.validation.constraints.NotNull;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class AddToItemWishlistRequest {
    @NotNull(message = "Variant is required")
    private Long variantId;
}
