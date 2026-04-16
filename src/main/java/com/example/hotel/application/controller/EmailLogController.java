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

import com.example.hotel.application.dto.EmailLogRequest;
import com.example.hotel.application.entity.EmailLog;
import com.example.hotel.application.service.EmailLogService;

@RestController
@RequestMapping("/email-logs")
@CrossOrigin
public class EmailLogController {

    @Autowired
    private EmailLogService emailLogService;

    @GetMapping
    public List<EmailLog> getEmailLogs() {
        return emailLogService.getAllEmailLogs();
    }

    @PostMapping
    public EmailLog createEmailLog(@Valid @RequestBody EmailLogRequest request) {
        return emailLogService.createEmailLog(request);
    }
}
