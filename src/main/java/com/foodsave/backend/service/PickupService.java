package com.foodsave.backend.service;

import com.foodsave.backend.dto.request.PickupRequestDto;
import com.foodsave.backend.dto.response.PickupResponse;
import com.foodsave.backend.model.enums.PickupStatus;
import java.util.List;

public interface PickupService {
    PickupResponse createPickupRequest(PickupRequestDto request);
    PickupResponse updatePickupStatus(Long pickupId, PickupStatus status);
    List<PickupResponse> getPickupsByVolunteer(Long volunteerId);
}