package com.example.hotel.application.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.example.hotel.application.entity.Hotel;

public interface HotelRepository extends JpaRepository<Hotel, Long> {
}