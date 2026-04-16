package com.example.hotel.application.service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.example.hotel.application.entity.Hotel;
import com.example.hotel.application.repository.HotelRepository;

@Service
public class HotelService {

    @Autowired
    private HotelRepository repo;

    public List<Hotel> getAllHotels() {
        return repo.findAll();
    }

    public Hotel addHotel(Hotel hotel) {
        return repo.save(hotel);
    }
}