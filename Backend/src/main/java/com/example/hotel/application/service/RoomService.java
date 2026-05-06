package com.example.hotel.application.service;

import java.util.List;

import org.springframework.stereotype.Service;

import com.example.hotel.application.entity.Room;
import com.example.hotel.application.repository.RoomRepository;

@Service
public class RoomService {

    private final RoomRepository roomRepository;

    public RoomService(RoomRepository roomRepository) {
        this.roomRepository = roomRepository;
    }

    public List<Room> getAllRooms() {
        return roomRepository.findAll();
    }

    public Room resolveRoomByHotelAndType(String hotelName, String roomType) {
        if (hotelName == null || hotelName.isBlank() || roomType == null || roomType.isBlank()) {
            throw new IllegalArgumentException("hotelName and roomType are required.");
        }

        return roomRepository
                .findByHotel_NameIgnoreCaseAndRoomTypeIgnoreCase(hotelName.trim(), roomType.trim())
                .orElseThrow(() -> new IllegalArgumentException("Room not found for selected hotel and room type."));
    }
}
