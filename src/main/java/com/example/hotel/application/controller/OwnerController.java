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

import com.example.hotel.application.entity.Owner;
import com.example.hotel.application.service.OwnerService;

@RestController
@RequestMapping("/owners")
@CrossOrigin
public class OwnerController {

    @Autowired
    private OwnerService ownerService;

    @GetMapping
    public List<Owner> getOwners() {
        return ownerService.getAllOwners();
    }

    @PostMapping
    public Owner createOwner(@Valid@RequestBody Owner owner) {
        return ownerService.saveOwner(owner);
    }
}
