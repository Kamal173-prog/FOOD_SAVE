package com.foodsave.backend.service.impl;

import com.foodsave.backend.dto.mapper.DonationMapper;
import com.foodsave.backend.dto.request.DonationRequest;
import com.foodsave.backend.dto.response.DonationResponse;
import com.foodsave.backend.model.Donation;
import com.foodsave.backend.model.User;
import com.foodsave.backend.model.enums.DonationStatus;
import com.foodsave.backend.repository.DonationRepository;
import com.foodsave.backend.repository.UserRepository;
import com.foodsave.backend.service.DonationService;
import org.springframework.stereotype.Service;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class DonationServiceImpl implements DonationService {

    private final DonationRepository donationRepository;
    private final UserRepository userRepository;
    private final DonationMapper donationMapper;

    public DonationServiceImpl(DonationRepository donationRepository, 
                               UserRepository userRepository, 
                               DonationMapper donationMapper) {
        this.donationRepository = donationRepository;
        this.userRepository = userRepository;
        this.donationMapper = donationMapper;
    }

    @Override
    public DonationResponse createDonation(DonationRequest request) {
        // Find the donor user or throw an error if they don't exist
        User donor = userRepository.findById(request.getDonorId())
                .orElseThrow(() -> new RuntimeException("Error: Donor user not found!"));

        Donation donation = donationMapper.toEntity(request, donor);
        Donation savedDonation = donationRepository.save(donation);
        return donationMapper.toResponse(savedDonation);
    }

    @Override
    public List<DonationResponse> getAllDonations() {
        return donationRepository.findAll().stream()
                .map(donationMapper::toResponse)
                .collect(Collectors.toList());
    }

    @Override
    public List<DonationResponse> getDonationsByDonor(Long donorId) {
        return donationRepository.findByDonorId(donorId).stream()
                .map(donationMapper::toResponse)
                .collect(Collectors.toList());
    }

    @Override
    public List<DonationResponse> getDonationsByStatus(DonationStatus status) {
        return donationRepository.findByStatus(status).stream()
                .map(donationMapper::toResponse)
                .collect(Collectors.toList());
    }
    
    @Override
    public DonationResponse getDonationById(Long id) {

        Donation donation =
                donationRepository.findById(id)
                        .orElseThrow(() ->
                                new RuntimeException(
                                        "Donation not found"));

        return donationMapper.toResponse(donation);
    }

    @Override
    public DonationResponse updateDonationStatus(Long donationId, DonationStatus status) {
        Donation donation = donationRepository.findById(donationId)
                .orElseThrow(() -> new RuntimeException("Error: Donation record not found!"));
        
        donation.setStatus(status);
        Donation updatedDonation = donationRepository.save(donation);
        return donationMapper.toResponse(updatedDonation);
    }
}