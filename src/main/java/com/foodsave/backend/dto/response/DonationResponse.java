package com.foodsave.backend.dto.response;

import com.foodsave.backend.model.enums.DonationStatus;
import lombok.Builder;
import lombok.Data;
import java.time.LocalDateTime;

@Data
@Builder
public class DonationResponse {
    private Long id;
    private Long donorId;
    private String donorName; // Displays a readable name in your UI without exposing the full entity
    private String foodItems;
    private Integer quantity;
    private String expiryTime;
    private String pickupAddress;
    private String imageUrl;
    private DonationStatus status;
    private LocalDateTime createdAt;
    private Double latitude;
    private Double longitude;
}