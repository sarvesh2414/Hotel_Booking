package com.example.hotel.application.dto;

public record PaymentRequest(
        Long bookingId,
        Double amount,
        String status,
        String paymentMethod,
        String transactionId) {
}
