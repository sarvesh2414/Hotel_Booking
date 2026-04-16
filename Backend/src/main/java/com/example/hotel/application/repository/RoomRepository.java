package com.example.hotel.application.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.example.hotel.application.entity.Room;

public interface RoomRepository extends JpaRepository<Room, Long> {
}