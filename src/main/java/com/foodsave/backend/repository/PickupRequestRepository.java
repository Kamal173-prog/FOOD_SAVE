package com.foodsave.backend.repository;

import com.foodsave.backend.model.PickupRequest;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface PickupRequestRepository extends JpaRepository<PickupRequest, Long> {
    // Finds all pickups managed by a specific volunteer/NGO using your 'handler' field
    List<PickupRequest> findByHandlerId(Long handlerId);
}