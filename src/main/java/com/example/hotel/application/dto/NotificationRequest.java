package com.example.hotel.application.dto;

import jakarta.validation.constraints.*;

public record NotificationRequest(
    @NotNull(message = "User ID required") Long userId,
    @NotBlank(message = "Message required") String message,
    @NotBlank(message = "Type required") String type,
    Boolean isRead
) {}
