package com.example.hotel.application.dto;

import java.time.LocalDate;

public record BookingRequest(
        Long userId,
        Long roomId,
        LocalDate checkIn,
        LocalDate checkOut,
        String status) {
}
