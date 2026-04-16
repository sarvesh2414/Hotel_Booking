package com.example.hotel.application.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.example.hotel.application.entity.Booking;

public interface BookingRepository extends JpaRepository<Booking, Long> {
}