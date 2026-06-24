package com.foodsave.backend.controller;

import com.foodsave.backend.dto.response.NotificationResponse;
import com.foodsave.backend.service.NotificationService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/notifications")
public class NotificationController {

    private final NotificationService notificationService;

    public NotificationController(NotificationService notificationService) {
        this.notificationService = notificationService;
    }

    // Get all notifications for a specific user
    @GetMapping("/user/{userId}")
    public ResponseEntity<List<NotificationResponse>> getUserNotifications(@PathVariable Long userId) {
        return ResponseEntity.ok(notificationService.getNotificationsByUser(userId));
    }

    // Mark an alert as read
    @PutMapping("/{id}/read")
    public ResponseEntity<NotificationResponse> readNotification(@PathVariable Long id) {
        return ResponseEntity.ok(notificationService.markAsRead(id));
    }
}