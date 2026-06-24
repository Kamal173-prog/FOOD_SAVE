package com.foodsave.backend.dto.request;

import lombok.Data;

@Data
public class PickupRequestDto {
    private Long donationId;  // The food item being claimed
    private Long volunteerId; // The user ID of the volunteer/NGO claiming it
}