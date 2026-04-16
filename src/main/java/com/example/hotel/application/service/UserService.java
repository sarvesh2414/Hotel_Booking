package com.example.hotel.application.service;

import java.time.LocalDateTime;

import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import com.example.hotel.application.dto.UserLoginRequest;
import com.example.hotel.application.dto.UserProfileResponse;
import com.example.hotel.application.dto.UserSignupRequest;
import com.example.hotel.application.dto.UserUpdateRequest;
import com.example.hotel.application.entity.User;
import com.example.hotel.application.repository.UserRepository;

@Service
public class UserService {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder = new BCryptPasswordEncoder();

    public UserService(UserRepository userRepository) {
        this.userRepository = userRepository;
    }

    public UserProfileResponse register(UserSignupRequest request) {
        validateSignup(request);

        userRepository.findByEmailIgnoreCase(request.email())
                .ifPresent(user -> {
                    throw new IllegalArgumentException("An account with this email already exists.");
                });

        User user = new User();
        user.setName(request.name().trim());
        user.setEmail(request.email().trim().toLowerCase());
        user.setPasswordHash(passwordEncoder.encode(request.password()));
        user.setPhone(request.phone() != null ? request.phone().trim() : "");
        user.setRole("USER");
        user.setCreatedAt(LocalDateTime.now());
        user.setLastLoginAt(LocalDateTime.now());

        return UserProfileResponse.from(userRepository.save(user));
    }

    public UserProfileResponse login(UserLoginRequest request) {
        if (request == null || request.email() == null || request.password() == null) {
            throw new IllegalArgumentException("Email and password are required.");
        }

        User user = userRepository.findByEmailIgnoreCase(request.email().trim())
                .orElseThrow(() -> new IllegalArgumentException("Invalid email or password."));

        if (!passwordEncoder.matches(request.password(), user.getPasswordHash())) {
            throw new IllegalArgumentException("Invalid email or password.");
        }

        user.setLastLoginAt(LocalDateTime.now());
        return UserProfileResponse.from(userRepository.save(user));
    }

    public UserProfileResponse getProfile(Long id) {
        return UserProfileResponse.from(getUserOrThrow(id));
    }

    public UserProfileResponse updateProfile(Long id, UserUpdateRequest request) {
        User user = getUserOrThrow(id);
        if (request.name() != null && !request.name().isBlank()) {
            user.setName(request.name().trim());
        }
        if (request.phone() != null) {
            user.setPhone(request.phone().trim());
        }
        return UserProfileResponse.from(userRepository.save(user));
    }

    private User getUserOrThrow(Long id) {
        if (id == null) {
            throw new IllegalArgumentException("User id is required.");
        }
        return userRepository.findById(id)
                .orElseThrow(() -> new IllegalArgumentException("User not found."));
    }

    private void validateSignup(UserSignupRequest request) {
        if (request == null) {
            throw new IllegalArgumentException("Signup data is required.");
        }
        if (request.name() == null || request.name().isBlank()) {
            throw new IllegalArgumentException("Name is required.");
        }
        if (request.email() == null || request.email().isBlank()) {
            throw new IllegalArgumentException("Email is required.");
        }
        if (request.password() == null || request.password().isBlank()) {
            throw new IllegalArgumentException("Password is required.");
        }
    }
}