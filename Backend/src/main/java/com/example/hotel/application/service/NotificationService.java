package com.example.hotel.application.service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.example.hotel.application.dto.NotificationRequest;
import com.example.hotel.application.entity.Notification;
import com.example.hotel.application.entity.User;
import com.example.hotel.application.repository.NotificationRepository;
import com.example.hotel.application.repository.UserRepository;

@Service
public class NotificationService {

    @Autowired
    private NotificationRepository notificationRepository;

    @Autowired
    private UserRepository userRepository;

    public List<Notification> getAllNotifications() {
        return notificationRepository.findAll();
    }

    public Notification createNotification(NotificationRequest request) {
        if (request == null) {
            throw new IllegalArgumentException("Notification request is required.");
        }

        User user = userRepository.findById(request.userId())
                .orElseThrow(() -> new IllegalArgumentException("User not found."));

        Notification notification = new Notification();
        notification.setUser(user);
        notification.setMessage(request.message());
        notification.setType(request.type());
        notification.setIsRead(request.isRead() != null && request.isRead());

        return notificationRepository.save(notification);
    }
}
