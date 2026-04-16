package com.example.hotel.application.repository;

import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;

import com.example.hotel.application.entity.Hotel;

public interface HotelRepository extends JpaRepository<Hotel, Long> {
	Optional<Hotel> findByNameIgnoreCase(String name);
}