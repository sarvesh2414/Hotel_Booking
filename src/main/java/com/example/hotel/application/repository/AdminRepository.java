package com.example.hotel.application.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.example.hotel.application.entity.Admin;

public interface AdminRepository extends JpaRepository<Admin, Long> {
}
