package com.example.hotel.application.dto;

public record EmailLogRequest(
        Long userId,
        String toEmail,
        String subject,
        String body,
        String status,
        String type) {
}
