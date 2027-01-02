package com.example.shelfy.service.impl;

import com.example.shelfy.dto.request.CheckoutRequest;
import com.example.shelfy.dto.response.*;
import com.example.shelfy.entity.*;
import com.example.shelfy.enums.OrderStatus;
import com.example.shelfy.enums.PaymentStatus;
import com.example.shelfy.exceptions.OrderAlreadyCancelledException;
import com.example.shelfy.exceptions.ResourceNotFoundException;
import com.example.shelfy.exceptions.UnauthorizedAccessException;
import com.example.shelfy.repository.CartRepository;
import com.example.shelfy.repository.OrderItemRepository;
import com.example.shelfy.repository.OrderRepository;
import com.example.shelfy.service.*;
import com.stripe.exception.StripeException;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.HashSet;
import java.util.List;
import java.util.Set;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class OrderServiceImpl implements OrderService {

    private final OrderRepository orderRepository;
    private final UserService userService;
    private final CartService cartService;
    private final AddressService addressService;
    private final PaymentService paymentService;
    private final CartRepository cartRepository;
    private final SellerService sellerService;
    private final OrderItemRepository orderItemRepository;


    @Override
    @Transactional
    public CheckoutResponse createOrder(CheckoutRequest request) throws StripeException {
        User currentUser = userService.getCurrentUser();
        Cart cart = cartService.getCartByUser(currentUser);

        Set<CartItem> cartItems = cart.getCartItems();

        if (cartItems.isEmpty()) {
            throw new ResourceNotFoundException("Cart is empty!");
        }

        Address address = addressService.getAddressById(request.getAddressId());

        Order order = new Order();

        order.setUser(currentUser);
        order.setAddress(address);
        order.setSeller(cartItems.iterator().next().getProduct().getSeller());
        order.setStatus(OrderStatus.PENDING);
        order.setTotalAmount(cart.getSubTotalPrice());
        order.setPaymentStatus(PaymentStatus.PENDING);
        order.setDeliverDateTime(LocalDateTime.now().plusDays(7));

        Set<OrderItem> orderItems = new HashSet<>();

        for (CartItem item : cartItems) {
            OrderItem orderItem = new OrderItem();
            orderItem.setOrder(order);
            orderItem.setProduct(item.getProduct());
            orderItem.setVariant(item.getVariant());
            orderItem.setQuantity(item.getQuantity());
            orderItem.setTotalAmount(item.getTotalPrice());

            orderItems.add(orderItem);
        }

        order.setOrderItems(orderItems);

        cart.getCartItems().clear();
        cart.setSubTotalPrice(0L);
        cart.setTotalPrice(0L);
        cart.setDiscount(0.0);

        cartRepository.save(cart);

        Order savedOrder = orderRepository.save(order);
        String url = paymentService.start(savedOrder.getId());

        return new CheckoutResponse(savedOrder.getId(), url);
    }

    @Override
    public void cancelOrder(Long orderId) {
        Order order = this.getOrderById(orderId);

        if (order.getStatus() == OrderStatus.CANCELLED) {
            throw new OrderAlreadyCancelledException("Order is already cancelled.");
        }

        if (order.getStatus() == OrderStatus.DELIVERED) {
            throw new OrderAlreadyCancelledException("Completed orders cannot be cancelled.");
        }

        order.setStatus(OrderStatus.CANCELLED);

        if (order.getPaymentStatus() == PaymentStatus.SUCCESS) {
            order.setPaymentStatus(PaymentStatus.REFUNDED);
        } else {
            order.setPaymentStatus(PaymentStatus.CANCELLED);
        }

        orderRepository.save(order);
    }

    @Override
    public List<OrderResponse> getOrders() {
        User currentUser = userService.getCurrentUser();
        return orderRepository.findByUser_IdOrderByCreatedAtDesc(currentUser.getId())
                .stream()
                .map(this::mapToOrderResponse)
                .toList();
    }

    @Override
    public List<OrderResponse> getOrderBySeller() {
        User currentUser = userService.getCurrentUser();
        Seller seller = sellerService.getSellerByUser(currentUser);
        return orderRepository.findBySeller_IdOrderByCreatedAtDesc(seller.getId())
                .stream()
                .map(this::mapToOrderResponse)
                .toList();
    }

    @Override
    public OrderResponse getOrderDetails(Long orderId, Long orderItemId) {
        Order order = this.getOrderById(orderId);
        OrderItem orderItem = orderItemRepository.findById(orderItemId)
                .orElseThrow(() -> new ResourceNotFoundException("Order item not found"));

        if (!orderItem.getOrder().getId().equals(orderId)) {
            throw new ResourceNotFoundException("Order item not found in this order");
        }

        OrderResponse response = mapToOrderResponse(order);
        response.setOrderItems(Set.of(mapToOrderItemResponse(orderItem)));

        return response;
    }

    @Override
    public void updateStatus(Long orderId, OrderStatus status) {
        User user = userService.getCurrentUser();
        Seller seller = sellerService.getSellerByUser(user);
        Order order = this.getOrderById(orderId);

        if (!order.getSeller().getId().equals(seller.getId())) {
            throw new UnauthorizedAccessException("You're not authorized to update status of this order");
        }

        order.setStatus(status);
        orderRepository.save(order);
    }


    @Override
    public Order getOrderById(Long id) {
        return orderRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Order not found"));
    }

    private OrderResponse mapToOrderResponse(Order order) {
        return new OrderResponse(
                order.getId(),
                order.getUser().getId(),
                order.getUser().getFullName(),
                order.getSeller().getId(),
                order.getSeller().getUser().getFullName(),
                order.getSeller().getBusinessName(),
                new AddressResponse(
                        order.getAddress().getId(),
                        order.getAddress().getName(),
                        order.getAddress().getPhoneNumber(),
                        order.getAddress().getPinCode(),
                        order.getAddress().getAddress(),
                        order.getAddress().getLocality(),
                        order.getAddress().getCity(),
                        order.getAddress().getState()
                ),
                order.getAddress().getAddress(),
                order.getOrderItems().stream().map(this::mapToOrderItemResponse).collect(Collectors.toSet()),
                order.getStatus(),
                order.getTotalAmount(),
                order.getPaymentStatus(),
                order.getDeliverDateTime(),
                order.getCreatedAt()
        );
    }

    private OrderItemResponse mapToOrderItemResponse(OrderItem orderItem) {
        return new OrderItemResponse(
                orderItem.getId(),
                orderItem.getProduct().getId(),
                orderItem.getProduct().getName(),
                orderItem.getProduct().getDescription(),
                orderItem.getVariant().getImages().getFirst(),
                orderItem.getVariant().getId(),
                orderItem.getVariant().getColor(),
                orderItem.getVariant().getSize(),
                orderItem.getQuantity(),
                orderItem.getOrder().getId(),
                orderItem.getTotalAmount(),
                orderItem.getCreatedAt()
        );
    }

}
