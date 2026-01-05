package com.hirelink.dto;

import com.hirelink.entity.Booking;
import jakarta.validation.constraints.*;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.LocalTime;

/**
 * Booking Data Transfer Object (DTO)
 * ===================================
 * 
 * WHAT IS A DTO?
 * A DTO is an object that carries data between processes.
 * We use DTOs instead of entities for several reasons:
 * 
 * 1. SECURITY: Don't expose internal entity structure
 * 2. FLEXIBILITY: Send only required data to client
 * 3. VALIDATION: Add validation rules for incoming data
 * 4. DECOUPLING: Changes in entity don't affect API contract
 * 
 * This file contains multiple DTO classes for different purposes:
 * - BookingDTO: For responses (sending data to client)
 * - CreateBookingRequest: For creating new bookings
 * - UpdateBookingRequest: For updating existing bookings
 */
public class BookingDTO {
    
    /**
     * Response DTO
     * ------------
     * Used when sending booking data TO the client.
     * Contains all the information the frontend needs to display.
     */
    @Data
    @Builder
    @NoArgsConstructor
    @AllArgsConstructor
    public static class BookingResponse {
        private Long id;
        private String bookingNumber;
        
        // Customer details (flattened from User entity)
        private Long customerId;
        private String customerName;
        private String customerEmail;
        private String customerPhone;
        
        // Provider details
        private Long providerId;
        private String providerName;
        private String providerPhone;
        
        // Service details
        private Long serviceId;
        private String serviceName;
        private String serviceCategory;
        
        // Booking details
        private LocalDate scheduledDate;
        private LocalTime scheduledTime;
        private String serviceAddress;
        private String pincode;
        private String description;
        private BigDecimal totalAmount;
        private String status;
        
        // Timestamps
        private LocalDateTime createdAt;
        private LocalDateTime updatedAt;
        
        /**
         * Convert Entity to DTO
         * ---------------------
         * Static factory method to create DTO from entity.
         * This keeps the conversion logic in one place.
         */
        public static BookingResponse fromEntity(Booking booking) {
            return BookingResponse.builder()
                    .id(booking.getId())
                    .bookingNumber(booking.getBookingNumber())
                    // Customer info
                    .customerId(booking.getCustomer().getId())
                    .customerName(booking.getCustomer().getName())
                    .customerEmail(booking.getCustomer().getEmail())
                    .customerPhone(booking.getCustomer().getPhone())
                    // Provider info
                    .providerId(booking.getProvider().getId())
                    .providerName(booking.getProvider().getName())
                    .providerPhone(booking.getProvider().getPhone())
                    // Service info
                    .serviceId(booking.getService().getId())
                    .serviceName(booking.getService().getName())
                    .serviceCategory(booking.getService().getCategory())
                    // Booking details
                    .scheduledDate(booking.getScheduledDate())
                    .scheduledTime(booking.getScheduledTime())
                    .serviceAddress(booking.getServiceAddress())
                    .pincode(booking.getPincode())
                    .description(booking.getDescription())
                    .totalAmount(booking.getTotalAmount())
                    .status(booking.getStatus().name())
                    .createdAt(booking.getCreatedAt())
                    .updatedAt(booking.getUpdatedAt())
                    .build();
        }
    }
    
    /**
     * Create Booking Request DTO
     * --------------------------
     * Used when receiving data FROM the client to CREATE a booking.
     * Includes validation annotations.
     * 
     * VALIDATION ANNOTATIONS:
     * @NotNull - Field cannot be null
     * @NotBlank - String cannot be null, empty, or whitespace
     * @Future - Date must be in the future
     * @Size - String length constraints
     * @Pattern - Must match regex pattern
     */
    @Data
    @NoArgsConstructor
    @AllArgsConstructor
    public static class CreateBookingRequest {
        
        @NotNull(message = "Customer ID is required")
        private Long customerId;
        
        @NotNull(message = "Provider ID is required")
        private Long providerId;
        
        @NotNull(message = "Service ID is required")
        private Long serviceId;
        
        @NotNull(message = "Scheduled date is required")
        @FutureOrPresent(message = "Scheduled date must be today or in the future")
        private LocalDate scheduledDate;
        
        @NotNull(message = "Scheduled time is required")
        private LocalTime scheduledTime;
        
        @NotBlank(message = "Service address is required")
        @Size(min = 10, max = 500, message = "Address must be between 10 and 500 characters")
        private String serviceAddress;
        
        @NotBlank(message = "Pincode is required")
        @Pattern(regexp = "^[0-9]{6}$", message = "Pincode must be exactly 6 digits")
        private String pincode;
        
        @Size(max = 1000, message = "Description cannot exceed 1000 characters")
        private String description;
    }
    
    /**
     * Update Booking Request DTO
     * --------------------------
     * Used for updating an existing booking.
     * All fields are optional (only update what's provided).
     */
    @Data
    @NoArgsConstructor
    @AllArgsConstructor
    public static class UpdateBookingRequest {
        
        @FutureOrPresent(message = "Scheduled date must be today or in the future")
        private LocalDate scheduledDate;
        
        private LocalTime scheduledTime;
        
        @Size(min = 10, max = 500, message = "Address must be between 10 and 500 characters")
        private String serviceAddress;
        
        @Pattern(regexp = "^[0-9]{6}$", message = "Pincode must be exactly 6 digits")
        private String pincode;
        
        @Size(max = 1000, message = "Description cannot exceed 1000 characters")
        private String description;
    }
    
    /**
     * Update Status Request DTO
     * -------------------------
     * Used for updating only the booking status.
     */
    @Data
    @NoArgsConstructor
    @AllArgsConstructor
    public static class UpdateStatusRequest {
        
        @NotNull(message = "Status is required")
        private Booking.BookingStatus status;
        
        private String reason; // Optional reason for cancellation
    }
}
