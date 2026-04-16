package com.example.hotel.application.dto;

import jakarta.validation.constraints.*;

public record EmailLogRequest(
    Long userId,
    @Email(message = "Invalid email") String toEmail,
    @NotBlank(message = "Subject required") String subject,
    @NotBlank(message = "Body required") String body,
    String status,
    String type
) {}