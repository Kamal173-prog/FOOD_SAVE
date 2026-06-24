package com.foodsave.backend.service;

import com.foodsave.backend.dto.response.NotificationResponse;
import com.foodsave.backend.model.User;
import java.util.List;

public interface NotificationService {
    // Internal helper method to easily create alerts across our services
    void createNotification(User user, String message);
    
    // Fetch all alerts for a specific user profile
    List<NotificationResponse> getNotificationsByUser(Long userId);
    
    // Mark a specific notification as read
    NotificationResponse markAsRead(Long notificationId);
}