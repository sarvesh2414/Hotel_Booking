package com.example.hotel.application.dto;

import jakarta.validation.constraints.*;
import java.time.LocalDate;

public record BookingRequest(
    @NotNull(message = "User ID required") Long userId,
    @NotNull(message = "Room ID required") Long roomId,
    @NotNull(message = "Check-in required")
    @FutureOrPresent(message = "Check-in must be today or future") LocalDate checkIn,
    @NotNull(message = "Check-out required") LocalDate checkOut,
    String status
) {}