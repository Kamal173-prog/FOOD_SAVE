package com.foodsave.backend.repository;

import com.foodsave.backend.model.Review;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface ReviewRepository extends JpaRepository<Review, Long> {
    // Fetch all feedback left for a particular user profile
    List<Review> findByRevieweeId(Long revieweeId);
}