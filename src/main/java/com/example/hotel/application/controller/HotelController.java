package com.example.hotel.application.controller;

import java.util.List;

import jakarta.validation.Valid;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.example.hotel.application.entity.Hotel;
import com.example.hotel.application.service.HotelService;

@RestController
@RequestMapping("/hotels")
@CrossOrigin // allows frontend to connect
public class HotelController {

    @Autowired
    private HotelService service;

    @GetMapping
    public List<Hotel> getHotels() {
        return service.getAllHotels();
    }

    @PostMapping
    public Hotel addHotel(@Valid@RequestBody Hotel hotel) {
        return service.addHotel(hotel);
    }
}