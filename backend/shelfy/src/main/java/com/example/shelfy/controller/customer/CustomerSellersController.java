package com.example.shelfy.controller.customer;

import com.example.shelfy.dto.request.BecomeSellerRequest;
import com.example.shelfy.dto.response.AuthResponse;
import com.example.shelfy.service.SellerService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/sellers")
@RequiredArgsConstructor
public class CustomerSellersController {

    private final SellerService sellerService;

    @PostMapping("/apply")
    public ResponseEntity<AuthResponse> becomeSellerHandler(@RequestBody @Valid BecomeSellerRequest request) {
        AuthResponse response = sellerService.becomeSeller(request);
        return ResponseEntity.status(HttpStatus.CREATED).body(response);
    }
}
