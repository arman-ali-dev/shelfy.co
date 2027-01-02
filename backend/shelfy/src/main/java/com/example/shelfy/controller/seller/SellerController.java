package com.example.shelfy.controller.seller;

import com.example.shelfy.dto.request.BecomeSellerRequest;
import com.example.shelfy.dto.request.UpdateSellerProfileRequest;
import com.example.shelfy.dto.response.AuthResponse;
import com.example.shelfy.dto.response.SellerProfileResponse;
import com.example.shelfy.service.SellerService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/seller")
@RequiredArgsConstructor
public class SellerController {

    private final SellerService sellerService;


    @GetMapping("/profile")
    public ResponseEntity<SellerProfileResponse> getProfileHandler() {
        SellerProfileResponse response = sellerService.getSellerProfile();
        return ResponseEntity.ok(response);
    }

    @PutMapping("/profile")
    public ResponseEntity<SellerProfileResponse> updateProfileHandler(
            @RequestBody @Valid UpdateSellerProfileRequest request) {
        SellerProfileResponse response = sellerService.updateSeller(request);
        return ResponseEntity.ok(response);
    }
}
