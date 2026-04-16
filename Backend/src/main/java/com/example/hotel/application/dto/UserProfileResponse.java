package com.example.hotel.application.dto;

import com.example.hotel.application.entity.User;

public record UserProfileResponse(
        Long id,
        String name,
        String email,
        String phone,
        String role,
        String createdAt,
        String lastLoginAt
) {
    public static UserProfileResponse from(User user) {
        return new UserProfileResponse(
                user.getId(),
                user.getName(),
                user.getEmail(),
                user.getPhone(),
                user.getRole(),
                user.getCreatedAt() != null ? user.getCreatedAt().toString() : null,
                user.getLastLoginAt() != null ? user.getLastLoginAt().toString() : null
        );
    }
}