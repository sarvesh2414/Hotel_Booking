package com.example.hotel.application.dto;

public record UserSignupRequest(String name, String email, String password, String phone) {
}