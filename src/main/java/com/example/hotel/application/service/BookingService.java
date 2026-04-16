package com.example.hotel.application.service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.example.hotel.application.dto.BookingRequest;
import com.example.hotel.application.entity.Booking;
import com.example.hotel.application.entity.Room;
import com.example.hotel.application.entity.User;
import com.example.hotel.application.repository.BookingRepository;
import com.example.hotel.application.repository.RoomRepository;
import com.example.hotel.application.repository.UserRepository;

@Service
public class BookingService {

    @Autowired
    private BookingRepository bookingRepository;

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private RoomRepository roomRepository;

    public Booking saveBooking(BookingRequest request) {
        if (request == null) {
            throw new IllegalArgumentException("Booking request is required.");
        }

        User user = userRepository.findById(request.userId())
                .orElseThrow(() -> new IllegalArgumentException("User not found."));

        Room room = roomRepository.findById(request.roomId())
                .orElseThrow(() -> new IllegalArgumentException("Room not found."));

        Booking booking = new Booking();
        booking.setUser(user);
        booking.setRoom(room);
        booking.setCheckIn(request.checkIn());
        booking.setCheckOut(request.checkOut());
        booking.setStatus(request.status() == null || request.status().isBlank()
                ? "CONFIRMED"
                : request.status().trim().toUpperCase());

        return bookingRepository.save(booking);
    }

    public List<Booking> getAllBookings() {
        return bookingRepository.findAll();
    }
}