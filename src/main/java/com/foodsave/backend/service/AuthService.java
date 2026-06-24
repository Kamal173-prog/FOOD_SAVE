package com.foodsave.backend.service;

import com.foodsave.backend.dto.request.LoginRequest;
import com.foodsave.backend.dto.request.RegisterRequest;
import com.foodsave.backend.dto.response.UserResponse;

public interface AuthService {
    UserResponse register(RegisterRequest request);
    UserResponse login(LoginRequest request);
}