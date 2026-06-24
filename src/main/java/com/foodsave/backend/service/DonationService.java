package com.foodsave.backend.service;

import com.foodsave.backend.dto.request.DonationRequest;
import com.foodsave.backend.dto.response.DonationResponse;
import com.foodsave.backend.model.enums.DonationStatus;
import java.util.List;

public interface DonationService {
    DonationResponse createDonation(DonationRequest request);
    List<DonationResponse> getAllDonations();
    List<DonationResponse> getDonationsByDonor(Long donorId);
    List<DonationResponse> getDonationsByStatus(DonationStatus status);
    DonationResponse updateDonationStatus(Long donationId, DonationStatus status);
    DonationResponse getDonationById(Long id);
}