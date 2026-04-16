package com.example.hotel.application.dto;

import jakarta.validation.constraints.*;

public record PaymentRequest(
    @NotNull(message = "Booking ID required") Long bookingId,
    @Positive(message = "Amount must be positive") Double amount,
    @NotBlank(message = "Payment method required") String paymentMethod,
    String status,
    String transactionId
) {}