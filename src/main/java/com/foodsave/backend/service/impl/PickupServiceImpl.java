package com.foodsave.backend.service.impl;

import com.foodsave.backend.dto.request.PickupRequestDto;
import com.foodsave.backend.dto.response.PickupResponse;
import com.foodsave.backend.model.Donation;
import com.foodsave.backend.model.PickupRequest;
import com.foodsave.backend.model.User;
import com.foodsave.backend.model.enums.DonationStatus;
import com.foodsave.backend.model.enums.PickupStatus;
import com.foodsave.backend.repository.DonationRepository;
import com.foodsave.backend.repository.PickupRequestRepository;
import com.foodsave.backend.repository.UserRepository;
import com.foodsave.backend.service.NotificationService;
import com.foodsave.backend.service.PickupService;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.time.LocalDateTime;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class PickupServiceImpl implements PickupService {

    private final PickupRequestRepository pickupRepository;
    private final DonationRepository donationRepository;
    private final UserRepository userRepository;
    private final NotificationService notificationService; // <-- Wired In

    public PickupServiceImpl(PickupRequestRepository pickupRepository,
                             DonationRepository donationRepository,
                             UserRepository userRepository,
                             NotificationService notificationService) { // <-- Added to constructor
        this.pickupRepository = pickupRepository;
        this.donationRepository = donationRepository;
        this.userRepository = userRepository;
        this.notificationService = notificationService;
    }

    @Override
    @Transactional
    public PickupResponse createPickupRequest(PickupRequestDto request) {
        Donation donation = donationRepository.findById(request.getDonationId())
                .orElseThrow(() -> new RuntimeException("Error: Donation record not found!"));

        if (donation.getStatus() != DonationStatus.PENDING) {
            throw new RuntimeException("Error: This donation has already been claimed or completed!");
        }

        User volunteer = userRepository.findById(request.getVolunteerId())
                .orElseThrow(() -> new RuntimeException("Error: Volunteer profile not found!"));

        PickupRequest pickupRequest = PickupRequest.builder()
                .donation(donation)
                .handler(volunteer)
                .status(com.foodsave.backend.model.enums.PickupStatus.ASSIGNED)
                .startTime(LocalDateTime.now())
                .build();

        donation.setStatus(DonationStatus.ACCEPTED);
        donationRepository.save(donation);

        PickupRequest savedPickup = pickupRepository.save(pickupRequest);

        // --- AUTOMATED NOTIFICATION TRIGGER ---
        if (donation.getDonor() != null) {
            String alertMessage = "Great news! A volunteer has accepted your donation claim for: " + donation.getFoodItems();
            notificationService.createNotification(donation.getDonor(), alertMessage);
        }

        return mapToResponse(savedPickup);
    }

    @Override
    @Transactional
    public PickupResponse updatePickupStatus(
            Long pickupId,
            PickupStatus status) {

        PickupRequest pickupRequest =
                pickupRepository.findById(pickupId)
                .orElseThrow(() ->
                    new RuntimeException(
                        "Error: Pickup request record not found!"
                    )
                );

        pickupRequest.setStatus(status);

        Donation donation =
                pickupRequest.getDonation();

        User donor =
                donation.getDonor();

        if (status == PickupStatus.IN_TRANSIT) {

            donation.setStatus(
                    DonationStatus.ACCEPTED
            );

            if (donor != null) {

                notificationService
                    .createNotification(
                        donor,
                        "Your donation '"
                        + donation.getFoodItems()
                        + "' is now being picked up."
                    );
            }
        }

        if (status == PickupStatus.COMPLETED) {

            donation.setStatus(
                    DonationStatus.DELIVERED
            );

            pickupRequest.setEndTime(
                    LocalDateTime.now()
            );

            if (donor != null) {

                notificationService
                    .createNotification(
                        donor,
                        "Your donation '"
                        + donation.getFoodItems()
                        + "' has been delivered successfully."
                    );
            }
        }

        donationRepository.save(donation);

        PickupRequest updatedPickup =
                pickupRepository.save(
                    pickupRequest
                );

        return mapToResponse(
                updatedPickup
        );
    }

    @Override
    public List<PickupResponse> getPickupsByVolunteer(Long volunteerId) {
        return pickupRepository.findByHandlerId(volunteerId).stream()
                .map(this::mapToResponse)
                .collect(Collectors.toList());
    }

    private PickupResponse mapToResponse(PickupRequest pickup) {
        return PickupResponse.builder()
                .id(pickup.getId())
                .donationId(pickup.getDonation().getId())
                .foodItems(pickup.getDonation().getFoodItems())
                .pickupAddress(pickup.getDonation().getPickupAddress())
                .volunteerId(pickup.getHandler().getId())
                .volunteerName(pickup.getHandler().getFullName())
                .status(pickup.getStatus())
                .createdAt(pickup.getStartTime())
                .build();
    }
}