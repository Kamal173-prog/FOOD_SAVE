package com.foodsave.backend.dto.request;

import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.Data;

@Data
public class DonationRequest {

    @NotNull(message = "Donor ID is required")
    private Long donorId;

    @NotBlank(message = "Food items description cannot be blank")
    private String foodItems;

    @NotNull(message = "Quantity is required")
    @Min(value = 1, message = "Quantity must be at least 1 item/serving")
    private Integer quantity;

    @NotBlank(message = "Expiry timeline details are required")
    private String expiryTime;

    @NotBlank(message = "Pickup address is required")
    private String pickupAddress;

    private String imageUrl;

    // NEW FIELDS
    private Double latitude;

    private Double longitude;
}