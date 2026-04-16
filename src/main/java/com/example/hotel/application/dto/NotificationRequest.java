package com.example.hotel.application.dto;

public record NotificationRequest(
        Long userId,
        String message,
        String type,
        Boolean isRead) {
}
