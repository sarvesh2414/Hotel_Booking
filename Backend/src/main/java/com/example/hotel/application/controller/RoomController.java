package com.example.hotel.application.controller;

import java.util.List;

import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.example.hotel.application.entity.Room;
import com.example.hotel.application.service.RoomService;

@RestController
@RequestMapping("/rooms")
@CrossOrigin
public class RoomController {

    private final RoomService roomService;

    public RoomController(RoomService roomService) {
        this.roomService = roomService;
    }

    @GetMapping
    public List<Room> getRooms() {
        return roomService.getAllRooms();
    }

    @GetMapping("/resolve")
    public Room resolveRoomByHotelAndType(
            @RequestParam String hotelName,
            @RequestParam String roomType) {
        return roomService.resolveRoomByHotelAndType(hotelName, roomType);
    }
}
