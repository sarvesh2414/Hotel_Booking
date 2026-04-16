package com.example.hotel.application.dto;

import jakarta.validation.constraints.*;

public record UserLoginRequest(
    @Email(message = "Invalid email")
    @NotBlank(message = "Email required") String email,
    @NotBlank(message = "Password required") String password
) {}