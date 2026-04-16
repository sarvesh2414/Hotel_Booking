package com.example.hotel.application.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.example.hotel.application.entity.Payment;

public interface PaymentRepository extends JpaRepository<Payment, Long> {
}
