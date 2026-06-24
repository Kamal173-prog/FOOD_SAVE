package com.foodsave.backend.controller;

import com.foodsave.backend.dto.request.LoginRequest;
import com.foodsave.backend.dto.request.RegisterRequest;
import com.foodsave.backend.dto.response.UserResponse;
import com.foodsave.backend.service.AuthService;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import jakarta.validation.Valid;

@RestController
@RequestMapping("/api/auth")
public class AuthController {

    private final AuthService authService;

    // Constructor injection to wire up our business logic service layer
    public AuthController(AuthService authService) {
        this.authService = authService;
    }

    // 1. Endpoint for User Registration: POST http://localhost:9990/api/auth/register
    @PostMapping("/register")
    public ResponseEntity<UserResponse> registerUser(@Valid @RequestBody RegisterRequest registerRequest) {
        UserResponse response = authService.register(registerRequest);
        return new ResponseEntity<>(response, HttpStatus.CREATED);
    }

    // 2. Endpoint for User Login: POST http://localhost:9990/api/auth/login
    @PostMapping("/login")
    public ResponseEntity<UserResponse> loginUser(@Valid @RequestBody LoginRequest loginRequest) {
        UserResponse response = authService.login(loginRequest);
        return ResponseEntity.ok(response);
    }
}