package com.foodsave.backend.repository;

import com.foodsave.backend.model.Donation;
import com.foodsave.backend.model.enums.DonationStatus;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface DonationRepository extends JpaRepository<Donation, Long> {
    // Find all donations submitted by a specific donor
    List<Donation> findByDonorId(Long donorId);
    
    // Find all active food donations (e.g., status = PENDING) so NGOs can find them
    List<Donation> findByStatus(DonationStatus status);
}