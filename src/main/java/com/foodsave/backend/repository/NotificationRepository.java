package com.foodsave.backend.repository;

import com.foodsave.backend.model.Notification;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface NotificationRepository extends JpaRepository<Notification, Long> {
    // Fetch notifications for a specific user ordered by newest arrivals
    List<Notification> findByUserIdOrderByCreatedAtDesc(Long userId);
    
    // Fetch only unread alerts for a user
    List<Notification> findByUserIdAndIsReadFalse(Long userId);
}