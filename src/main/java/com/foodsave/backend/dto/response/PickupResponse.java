package com.foodsave.backend.dto.response;

import com.foodsave.backend.model.enums.PickupStatus;
import lombok.Builder;
import lombok.Data;
import java.time.LocalDateTime;

@Data
@Builder
public class PickupResponse {
    private Long id;
    private Long donationId;
    private String foodItems;
    private String pickupAddress;
    private Long volunteerId;
    private String volunteerName;
    private PickupStatus status;
    private LocalDateTime createdAt;
}