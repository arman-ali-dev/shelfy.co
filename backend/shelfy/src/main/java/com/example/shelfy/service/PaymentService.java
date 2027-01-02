package com.example.shelfy.service;

import com.stripe.exception.StripeException;

public interface PaymentService {
    public String start(Long orderId) throws StripeException;

    public boolean confirm(Long orderId) throws StripeException;
}
