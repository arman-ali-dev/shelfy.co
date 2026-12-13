package com.example.shelfy.dto.response;

import com.example.shelfy.entity.Product;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
@AllArgsConstructor
public class WishlistItemResponse {
    private Long id;
    private ProductResponse product;
}
