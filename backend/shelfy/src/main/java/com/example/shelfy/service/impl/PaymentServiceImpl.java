package com.example.shelfy.service.impl;

import com.example.shelfy.entity.Order;
import com.example.shelfy.entity.Transaction;
import com.example.shelfy.enums.OrderStatus;
import com.example.shelfy.exceptions.ResourceNotFoundException;
import com.example.shelfy.repository.OrderRepository;
import com.example.shelfy.repository.TransactionRepository;
import com.example.shelfy.service.OrderService;
import com.example.shelfy.service.PaymentService;
import com.stripe.StripeClient;
import com.stripe.exception.StripeException;
import com.stripe.model.checkout.Session;
import com.stripe.param.checkout.SessionCreateParams;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class PaymentServiceImpl implements PaymentService {

    private final OrderRepository orderRepository;
    private final StripeClient stripe;
    private final String currency;
    private final String frontendUrl;
    private final TransactionRepository transactionRepository;

    public PaymentServiceImpl(OrderRepository orderRepository,
                              @Value("${stripe.secret-key}") String secretKey,
                              @Value("${stripe.currency}") String currency,
                              @Value("${app.frontend-url}") String frontendUrl,
                              TransactionRepository transactionRepository) {
        this.orderRepository = orderRepository;
        this.stripe = new StripeClient(secretKey);
        this.currency = currency;
        this.frontendUrl = frontendUrl;
        this.transactionRepository = transactionRepository;
    }


    @Override
    @Transactional
    public String start(Long orderId) throws StripeException {
        Order order = orderRepository.findById(orderId)
                .orElseThrow(() -> new ResourceNotFoundException("Order not found"));

        long amount = Math.multiplyExact(order.getTotalAmount(), 100L);

        var product = SessionCreateParams.LineItem.PriceData.ProductData.builder()
                .setName("Order #" + orderId)
                .build();

        var price = SessionCreateParams.LineItem.PriceData.builder()
                .setCurrency(currency)
                .setUnitAmount(amount)
                .setProductData(product)
                .build();

        var params = SessionCreateParams.builder()
                .setMode(SessionCreateParams.Mode.PAYMENT)
                .addLineItem(SessionCreateParams.LineItem.builder()
                        .setPriceData(price)
                        .setQuantity(1L)
                        .build())
                .setSuccessUrl(frontendUrl + "/order-placed?orderId=" + orderId)
                .setCancelUrl(frontendUrl + "/payment-cancel")
                .build();

        Session session = stripe.v1().checkout().sessions().create(params);
        order.setStripeSessionId(session.getId());
        order.setStatus(OrderStatus.CONFIRMED);

        Transaction transaction = new Transaction(
                order.getUser(),
                order,
                order.getTotalAmount(),
                order.getSeller());

        transactionRepository.save(transaction);

        return session.getUrl();
    }

    @Override
    public boolean confirm(Long orderId) throws StripeException {
        Order order = orderRepository.findById(orderId).orElseThrow();
        Session session = stripe.v1().checkout().sessions()
                .retrieve(order.getStripeSessionId());

        if ("paid".equals(session.getPaymentStatus())) {
            order.setStatus(OrderStatus.CONFIRMED);
            return true;
        }
        return false;
    }
}
