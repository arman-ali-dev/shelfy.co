package com.example.shelfy.dto.response;

import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
@AllArgsConstructor
public class WishlistItemResponse {
    private Long id;
    private String productName;
    private String productDescription;
    private VariantResponse variant;
}
