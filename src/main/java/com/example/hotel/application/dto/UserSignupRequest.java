package com.example.hotel.application.dto;

import jakarta.validation.constraints.*;

public record UserSignupRequest(
    @NotBlank(message = "Name is required") String name,
    @Email(message = "Invalid email format")
    @NotBlank(message = "Email is required") String email,
    @Size(min = 6, message = "Password must be at least 6 characters") String password,
    String phone
) {}