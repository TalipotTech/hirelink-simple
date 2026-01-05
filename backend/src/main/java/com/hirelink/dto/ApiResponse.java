package com.hirelink.dto;

import com.fasterxml.jackson.annotation.JsonInclude;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

/**
 * API Response Wrapper
 * ====================
 * 
 * This class provides a standardized format for ALL API responses.
 * Having a consistent response format makes it easier for frontend developers
 * to handle responses and display appropriate messages.
 * 
 * RESPONSE FORMAT:
 * {
 *     "success": true,
 *     "message": "Booking created successfully",
 *     "data": { ... actual data ... },
 *     "timestamp": "2026-01-05T10:30:00"
 * }
 * 
 * @JsonInclude(NON_NULL) - Don't include null fields in JSON response
 */
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
@JsonInclude(JsonInclude.Include.NON_NULL)
public class ApiResponse<T> {
    
    /**
     * Indicates if the request was successful
     */
    private boolean success;
    
    /**
     * Human-readable message about the result
     */
    private String message;
    
    /**
     * The actual data (generic type allows any data)
     */
    private T data;
    
    /**
     * Validation or other errors (if any)
     */
    private Object errors;
    
    /**
     * When the response was generated
     */
    private LocalDateTime timestamp;
    
    // =========================================================================
    // STATIC FACTORY METHODS
    // =========================================================================
    // These methods make it easy to create consistent responses
    
    /**
     * Create a success response with data
     * 
     * Usage: ApiResponse.success(bookingData)
     */
    public static <T> ApiResponse<T> success(T data) {
        return ApiResponse.<T>builder()
                .success(true)
                .message("Success")
                .data(data)
                .timestamp(LocalDateTime.now())
                .build();
    }
    
    /**
     * Create a success response with custom message and data
     * 
     * Usage: ApiResponse.success("Booking created!", bookingData)
     */
    public static <T> ApiResponse<T> success(String message, T data) {
        return ApiResponse.<T>builder()
                .success(true)
                .message(message)
                .data(data)
                .timestamp(LocalDateTime.now())
                .build();
    }
    
    /**
     * Create a success response with just a message (no data)
     * 
     * Usage: ApiResponse.success("Booking deleted successfully")
     */
    public static <T> ApiResponse<T> success(String message) {
        return ApiResponse.<T>builder()
                .success(true)
                .message(message)
                .timestamp(LocalDateTime.now())
                .build();
    }
    
    /**
     * Create an error response
     * 
     * Usage: ApiResponse.error("Booking not found")
     */
    public static <T> ApiResponse<T> error(String message) {
        return ApiResponse.<T>builder()
                .success(false)
                .message(message)
                .timestamp(LocalDateTime.now())
                .build();
    }
    
    /**
     * Create an error response with error details
     * 
     * Usage: ApiResponse.error("Validation failed", validationErrors)
     */
    public static <T> ApiResponse<T> error(String message, Object errors) {
        return ApiResponse.<T>builder()
                .success(false)
                .message(message)
                .errors(errors)
                .timestamp(LocalDateTime.now())
                .build();
    }
}
