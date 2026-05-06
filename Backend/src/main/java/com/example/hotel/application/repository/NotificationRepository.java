package com.example.hotel.application.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.example.hotel.application.entity.Notification;

public interface NotificationRepository extends JpaRepository<Notification, Long> {
}
