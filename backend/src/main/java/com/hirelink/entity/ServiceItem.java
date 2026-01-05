package com.hirelink.entity;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.math.BigDecimal;
import java.time.LocalDateTime;

/**
 * ServiceItem Entity
 * ------------------
 * Represents a service that can be booked (e.g., "Electrical Repair", "Plumbing")
 * 
 * NOTE: We name it "ServiceItem" instead of "Service" to avoid confusion
 * with Spring's @Service annotation.
 */
@Entity
@Table(name = "services")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class ServiceItem {
    
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    /**
     * Name of the service
     * Example: "Fan Installation", "Pipe Repair"
     */
    @Column(nullable = false, length = 200)
    private String name;
    
    /**
     * Detailed description of what the service includes
     */
    @Column(columnDefinition = "TEXT")
    private String description;
    
    /**
     * Category of the service
     * Example: "Electrical", "Plumbing", "Cleaning"
     */
    @Column(nullable = false, length = 100)
    private String category;
    
    /**
     * Base price for the service in INR
     * ---------------------------------
     * BigDecimal is used for monetary values to avoid floating-point errors
     * precision = 10 - Total digits
     * scale = 2 - Digits after decimal (e.g., 999.99)
     */
    @Column(nullable = false, precision = 10, scale = 2)
    private BigDecimal price;
    
    /**
     * Estimated time to complete the service (in minutes)
     */
    @Column(name = "duration_minutes")
    private Integer durationMinutes;
    
    /**
     * Whether this service is currently available for booking
     */
    @Column(name = "is_active")
    private Boolean isActive = true;
    
    @Column(name = "created_at")
    private LocalDateTime createdAt;
    
    @PrePersist
    protected void onCreate() {
        this.createdAt = LocalDateTime.now();
        if (this.isActive == null) {
            this.isActive = true;
        }
    }
}
