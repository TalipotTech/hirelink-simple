package com.hirelink.config;

import com.hirelink.dto.ApiResponse;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.validation.FieldError;
import org.springframework.web.bind.MethodArgumentNotValidException;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.RestControllerAdvice;

import java.util.HashMap;
import java.util.Map;

/**
 * Global Exception Handler
 * ========================
 * 
 * This class handles ALL exceptions thrown by controllers.
 * Instead of returning ugly stack traces, we return user-friendly error messages.
 * 
 * @RestControllerAdvice - Combines @ControllerAdvice + @ResponseBody
 * Applies to all controllers in the application.
 * 
 * HOW IT WORKS:
 * When an exception is thrown anywhere in a controller:
 * 1. Spring catches the exception
 * 2. Looks for a matching @ExceptionHandler method here
 * 3. Calls that method to generate the response
 * 
 * WITHOUT THIS: Clients see ugly 500 errors with stack traces
 * WITH THIS: Clients see clean error messages in our ApiResponse format
 */
@RestControllerAdvice
public class GlobalExceptionHandler {
    
    /**
     * Handle RuntimeException
     * -----------------------
     * Catches our custom runtime exceptions (like "Booking not found")
     */
    @ExceptionHandler(RuntimeException.class)
    public ResponseEntity<ApiResponse<Void>> handleRuntimeException(RuntimeException ex) {
        return ResponseEntity
                .status(HttpStatus.BAD_REQUEST)
                .body(ApiResponse.error(ex.getMessage()));
    }
    
    /**
     * Handle Validation Exceptions
     * ----------------------------
     * When @Valid fails, this method handles it.
     * Returns a map of field -> error message.
     * 
     * Example response:
     * {
     *     "success": false,
     *     "message": "Validation failed",
     *     "errors": {
     *         "scheduledDate": "Scheduled date must be today or in the future",
     *         "pincode": "Pincode must be exactly 6 digits"
     *     }
     * }
     */
    @ExceptionHandler(MethodArgumentNotValidException.class)
    public ResponseEntity<ApiResponse<Void>> handleValidationException(
            MethodArgumentNotValidException ex) {
        
        // Collect all validation errors
        Map<String, String> errors = new HashMap<>();
        ex.getBindingResult().getAllErrors().forEach(error -> {
            String fieldName = ((FieldError) error).getField();
            String errorMessage = error.getDefaultMessage();
            errors.put(fieldName, errorMessage);
        });
        
        return ResponseEntity
                .status(HttpStatus.BAD_REQUEST)
                .body(ApiResponse.error("Validation failed", errors));
    }
    
    /**
     * Handle all other exceptions
     * ---------------------------
     * Catch-all for any unhandled exceptions
     */
    @ExceptionHandler(Exception.class)
    public ResponseEntity<ApiResponse<Void>> handleGenericException(Exception ex) {
        // Log the actual error for debugging
        ex.printStackTrace();
        
        return ResponseEntity
                .status(HttpStatus.INTERNAL_SERVER_ERROR)
                .body(ApiResponse.error("An unexpected error occurred. Please try again later."));
    }
}
