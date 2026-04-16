package com.example.hotel.application.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.example.hotel.application.entity.EmailLog;

public interface EmailLogRepository extends JpaRepository<EmailLog, Long> {
}
