package com.foodsave.backend.model;

import com.foodsave.backend.model.enums.PickupStatus;
import jakarta.persistence.*;
import lombok.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "fdPickupRequest")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class PickupRequest {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "donation_id", nullable = false)
    private Donation donation;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "handler_id", nullable = false)
    private User handler; 

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private PickupStatus status;

    private LocalDateTime startTime;
    private LocalDateTime endTime;
}