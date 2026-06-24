package com.foodsave.backend.dto.mapper;

import com.foodsave.backend.dto.request.DonationRequest;
import com.foodsave.backend.dto.response.DonationResponse;
import com.foodsave.backend.model.Donation;
import com.foodsave.backend.model.User;
import com.foodsave.backend.model.enums.DonationStatus;
import org.springframework.stereotype.Component;

@Component
public class DonationMapper {

	public Donation toEntity(DonationRequest request, User donor) {
	    if (request == null) return null;

	    return Donation.builder()
	            .donor(donor)
	            .foodItems(request.getFoodItems())
	            .quantity(request.getQuantity())
	            .expiryTime(request.getExpiryTime())
	            .pickupAddress(request.getPickupAddress())
	            .imageUrl(request.getImageUrl())
	            .latitude(request.getLatitude())
	            .longitude(request.getLongitude())

	            .status(DonationStatus.PENDING)
	            .build();
	}

    public DonationResponse toResponse(Donation donation) {
        if (donation == null) return null;

        return DonationResponse.builder()
                .id(donation.getId())
                .donorId(donation.getDonor().getId())
                .donorName(donation.getDonor().getFullName()) // Grabs donor's full name safely
                .foodItems(donation.getFoodItems())
                .quantity(donation.getQuantity())
                .expiryTime(donation.getExpiryTime())
                .pickupAddress(donation.getPickupAddress())
                .imageUrl(donation.getImageUrl())
                .latitude(donation.getLatitude())
                .longitude(donation.getLongitude())
                .status(donation.getStatus())
                .createdAt(donation.getCreatedAt())
                .build();
    }
}