package com.foodsave.backend.controller;

import com.foodsave.backend.dto.response.AdminDashboardResponse;
import com.foodsave.backend.dto.response.UserResponse;
import com.foodsave.backend.model.User;
import com.foodsave.backend.repository.DonationRepository;
import com.foodsave.backend.repository.UserRepository;

import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/admin")
public class AdminController {

    private final UserRepository userRepository;

    private final DonationRepository donationRepository;

    public AdminController(
            UserRepository userRepository,
            DonationRepository donationRepository) {

        this.userRepository = userRepository;
        this.donationRepository = donationRepository;
    }

    @GetMapping("/dashboard")
    public AdminDashboardResponse getDashboardStats() {

        List<UserResponse> users =
                userRepository.findAll()
                        .stream()
                        .map(this::mapUser)
                        .collect(Collectors.toList());

        return AdminDashboardResponse.builder()
                .totalUsers(userRepository.count())
                .totalDonations(donationRepository.count())
                .users(users)
                .build();
    }

    private UserResponse mapUser(User user) {

        return UserResponse.builder()
                .id(user.getId())
                .fullName(user.getFullName())
                .email(user.getEmail())
                .phoneNumber(user.getPhoneNumber())
                .address(user.getAddress())
                .role(user.getRole())
                .createdAt(user.getCreatedAt())
                .build();
    }
}