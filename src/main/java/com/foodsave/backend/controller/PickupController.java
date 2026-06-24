package com.foodsave.backend.controller;

import com.foodsave.backend.dto.request.PickupRequestDto;
import com.foodsave.backend.dto.response.PickupResponse;
import com.foodsave.backend.model.enums.PickupStatus;
import com.foodsave.backend.service.PickupService;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/pickups")
public class PickupController {

    private final PickupService pickupService;

    // Spring automatically injects your PickupServiceImpl here
    public PickupController(PickupService pickupService) {
        this.pickupService = pickupService;
    }

    // Endpoint to claim a pending food donation
    @PostMapping
    public ResponseEntity<PickupResponse> claimDonation(@RequestBody PickupRequestDto request) {
        return new ResponseEntity<>(pickupService.createPickupRequest(request), HttpStatus.CREATED);
    }

    // Endpoint to update tracking status (ASSIGNED -> IN_TRANSIT -> COMPLETED)
    @PutMapping("/{id}/status")
    public ResponseEntity<PickupResponse> updateStatus(
            @PathVariable Long id,
            @RequestParam PickupStatus status) {
        return ResponseEntity.ok(pickupService.updatePickupStatus(id, status));
    }

    // Endpoint to get all claims made by a specific volunteer
    @GetMapping("/volunteer/{volunteerId}")
    public ResponseEntity<List<PickupResponse>> getVolunteerPickups(@PathVariable Long volunteerId) {
        return ResponseEntity.ok(pickupService.getPickupsByVolunteer(volunteerId));
    }
}