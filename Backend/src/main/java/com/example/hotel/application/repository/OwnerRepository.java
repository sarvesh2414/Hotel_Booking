package com.example.hotel.application.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.example.hotel.application.entity.Owner;

public interface OwnerRepository extends JpaRepository<Owner, Long> {
}
