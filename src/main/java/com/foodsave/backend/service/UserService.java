package com.foodsave.backend.service;

import com.foodsave.backend.dto.response.UserResponse;

import java.util.List;

public interface UserService {

    List<UserResponse> getAllUsers();

    UserResponse getUserById(Long id);
}