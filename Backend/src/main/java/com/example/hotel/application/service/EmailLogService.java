package com.example.hotel.application.service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.example.hotel.application.dto.EmailLogRequest;
import com.example.hotel.application.entity.EmailLog;
import com.example.hotel.application.entity.User;
import com.example.hotel.application.repository.EmailLogRepository;
import com.example.hotel.application.repository.UserRepository;

@Service
public class EmailLogService {

    @Autowired
    private EmailLogRepository emailLogRepository;

    @Autowired
    private UserRepository userRepository;

    public List<EmailLog> getAllEmailLogs() {
        return emailLogRepository.findAll();
    }

    public EmailLog createEmailLog(EmailLogRequest request) {
        if (request == null) {
            throw new IllegalArgumentException("Email log request is required.");
        }

        EmailLog emailLog = new EmailLog();
        if (request.userId() != null) {
            User user = userRepository.findById(request.userId())
                    .orElseThrow(() -> new IllegalArgumentException("User not found."));
            emailLog.setUser(user);
        }
        emailLog.setToEmail(request.toEmail());
        emailLog.setSubject(request.subject());
        emailLog.setBody(request.body());
        emailLog.setStatus(request.status());
        emailLog.setType(request.type());

        return emailLogRepository.save(emailLog);
    }
}
