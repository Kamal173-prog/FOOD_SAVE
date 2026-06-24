package com.foodsave.backend.service.impl;

import com.foodsave.backend.dto.mapper.UserMapper;
import com.foodsave.backend.dto.request.LoginRequest;
import com.foodsave.backend.dto.request.RegisterRequest;
import com.foodsave.backend.dto.response.UserResponse;
import com.foodsave.backend.model.User;
import com.foodsave.backend.model.enums.UserRole;
import com.foodsave.backend.repository.UserRepository;
import com.foodsave.backend.service.AuthService;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

@Service
public class AuthServiceImpl implements AuthService {

    private final UserRepository userRepository;
    private final UserMapper userMapper;
    private final PasswordEncoder passwordEncoder;

    public AuthServiceImpl(UserRepository userRepository, UserMapper userMapper, PasswordEncoder passwordEncoder) {
        this.userRepository = userRepository;
        this.userMapper = userMapper;
        this.passwordEncoder = passwordEncoder;
    }

    @Override
    public UserResponse register(RegisterRequest request) {
        if (userRepository.existsByEmail(request.getEmail())) {
            throw new RuntimeException("Error: Email is already taken!");
        }

        // Convert the incoming String role into the strict UserRole Enum safely using 'request'
        UserRole userRole;
        try {
            userRole = UserRole.valueOf(request.getRole().toUpperCase());
        } catch (IllegalArgumentException | NullPointerException e) {
            throw new RuntimeException("Error: Invalid role provided! Must be DONOR or VOLUNTEER.");
        }

        // Encode the plain text password into a secure cryptographic hash
        String encryptedPassword = passwordEncoder.encode(request.getPassword());

        User newUser = User.builder()
                .email(request.getEmail())
                .password(encryptedPassword)
                .fullName(request.getFullName())
                .phoneNumber(request.getPhoneNumber())
                .address(request.getAddress())
                .role(userRole) // <-- Using the successfully parsed enum variable
                .build();

        User savedUser = userRepository.save(newUser);
        return userMapper.toResponse(savedUser);
    }

    @Override
    public UserResponse login(LoginRequest request) {
        User user = userRepository.findByEmail(request.getEmail())
                .orElseThrow(() -> new RuntimeException("Error: User not found!"));

        // Use passwordEncoder.matches() to safely compare raw input with the database hash
        if (!passwordEncoder.matches(request.getPassword(), user.getPassword())) {
            throw new RuntimeException("Error: Invalid credentials!");
        }

        return userMapper.toResponse(user);
    }
}