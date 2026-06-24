package com.foodsave.backend.dto.response;

import lombok.Builder;
import lombok.Data;

import java.util.List;

@Data
@Builder
public class AdminDashboardResponse {

    private Long totalUsers;

    private Long totalDonations;

    private List<UserResponse> users;
}