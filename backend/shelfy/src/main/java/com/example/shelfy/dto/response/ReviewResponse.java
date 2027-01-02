package com.example.shelfy.dto.response;

import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.Setter;

import java.util.List;

@Getter
@Setter
@AllArgsConstructor
public class ReviewResponse {
    private Long id;
    private Double ratingValue;
    private String comment;
    private List<String> images;
    private Long userId;
    private String fullName;
    private String profileImage;
}
