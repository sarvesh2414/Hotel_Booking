package com.example.hotel.application.dto;

import jakarta.validation.constraints.*;

public record UserUpdateRequest(
    @NotBlank(message = "Name cannot be empty") String name,
    String phone
) {}