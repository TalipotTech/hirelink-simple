package com.hirelink.entity;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.LocalTime;

/**
 * Booking Entity
 * ==============
 * This is the MAIN entity of our application.
 * It represents a service booking made by a customer.
 * 
 * DATABASE RELATIONSHIPS:
 * - A Booking belongs to one Customer (User)
 * - A Booking belongs to one Provider (User)
 * - A Booking is for one Service (ServiceItem)
 * 
 * RELATIONSHIP TYPES IN JPA:
 * - @ManyToOne: Many bookings can belong to one user
 * - @OneToMany: One user can have many bookings (inverse)
 * - @OneToOne: One-to-one relationship
 * - @ManyToMany: Many-to-many relationship
 */
@Entity
@Table(name = "bookings")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class Booking {
    
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    /**
     * Unique booking reference number
     * -------------------------------
     * Format: BK + timestamp + random number
     * Example: BK20260105001
     */
    @Column(name = "booking_number", unique = true, nullable = false, length = 20)
    private String bookingNumber;
    
    /**
     * RELATIONSHIP: Many Bookings -> One Customer
     * -------------------------------------------
     * @ManyToOne - Many bookings can belong to one customer
     * @JoinColumn - Specifies the foreign key column name
     * 
     * This creates a 'customer_id' column in the bookings table
     * that references the 'id' column in the users table.
     */
    @ManyToOne(fetch = FetchType.EAGER)
    @JoinColumn(name = "customer_id", nullable = false)
    private User customer;
    
    /**
     * RELATIONSHIP: Many Bookings -> One Provider
     * -------------------------------------------
     * The service provider who will perform the service
     */
    @ManyToOne(fetch = FetchType.EAGER)
    @JoinColumn(name = "provider_id", nullable = false)
    private User provider;
    
    /**
     * RELATIONSHIP: Many Bookings -> One Service
     * ------------------------------------------
     * The service that is being booked
     */
    @ManyToOne(fetch = FetchType.EAGER)
    @JoinColumn(name = "service_id", nullable = false)
    private ServiceItem service;
    
    /**
     * Date when the service is scheduled
     * ----------------------------------
     * LocalDate stores only date (no time)
     * Example: 2026-01-15
     */
    @Column(name = "scheduled_date", nullable = false)
    private LocalDate scheduledDate;
    
    /**
     * Time when the service is scheduled
     * ----------------------------------
     * LocalTime stores only time (no date)
     * Example: 10:30:00
     */
    @Column(name = "scheduled_time", nullable = false)
    private LocalTime scheduledTime;
    
    /**
     * Address where the service will be provided
     */
    @Column(name = "service_address", nullable = false, columnDefinition = "TEXT")
    private String serviceAddress;
    
    /**
     * PIN code of the service location
     */
    @Column(name = "pincode", nullable = false, length = 6)
    private String pincode;
    
    /**
     * Description of the issue/requirement
     */
    @Column(name = "description", columnDefinition = "TEXT")
    private String description;
    
    /**
     * Total amount for the booking
     */
    @Column(name = "total_amount", precision = 10, scale = 2)
    private BigDecimal totalAmount;
    
    /**
     * Current status of the booking
     * -----------------------------
     * Uses an enum to restrict values to predefined statuses
     */
    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private BookingStatus status = BookingStatus.PENDING;
    
    /**
     * Timestamps for tracking
     */
    @Column(name = "created_at")
    private LocalDateTime createdAt;
    
    @Column(name = "updated_at")
    private LocalDateTime updatedAt;
    
    /**
     * Lifecycle Callbacks
     * -------------------
     * These methods are automatically called by JPA
     */
    @PrePersist
    protected void onCreate() {
        this.createdAt = LocalDateTime.now();
        this.updatedAt = LocalDateTime.now();
        
        // Generate booking number if not set
        if (this.bookingNumber == null) {
            this.bookingNumber = generateBookingNumber();
        }
    }
    
    @PreUpdate
    protected void onUpdate() {
        this.updatedAt = LocalDateTime.now();
    }
    
    /**
     * Generate a unique booking number
     * --------------------------------
     * Format: BK + YYYYMMDD + 3 random digits
     */
    private String generateBookingNumber() {
        String datePart = java.time.format.DateTimeFormatter
            .ofPattern("yyyyMMdd")
            .format(LocalDateTime.now());
        int random = (int) (Math.random() * 900) + 100; // 100-999
        return "BK" + datePart + random;
    }
    
    /**
     * Booking Status Enum
     * -------------------
     * Defines all possible states of a booking
     */
    public enum BookingStatus {
        PENDING,      // Just created, waiting for provider confirmation
        CONFIRMED,    // Provider accepted the booking
        IN_PROGRESS,  // Service is being performed
        COMPLETED,    // Service finished successfully
        CANCELLED     // Booking was cancelled
    }
}
