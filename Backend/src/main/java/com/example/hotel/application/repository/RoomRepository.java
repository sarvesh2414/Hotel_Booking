package com.example.hotel.application.repository;

import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;

import com.example.hotel.application.entity.Hotel;
import com.example.hotel.application.entity.Room;

public interface RoomRepository extends JpaRepository<Room, Long> {
	Optional<Room> findByHotel_NameIgnoreCaseAndRoomTypeIgnoreCase(String hotelName, String roomType);

	boolean existsByHotelAndRoomTypeIgnoreCase(Hotel hotel, String roomType);
}