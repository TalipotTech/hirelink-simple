package com.hirelink.controller;

import com.hirelink.dto.ApiResponse;
import com.hirelink.dto.BookingDTO;
import com.hirelink.entity.Booking;
import com.hirelink.service.BookingService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

/**
 * Booking Controller
 * ==================
 * 
 * This is the CONTROLLER LAYER - it handles HTTP requests and responses.
 * It acts as the entry point for all booking-related API endpoints.
 * 
 * REST API DESIGN:
 * - GET    /api/bookings          - Get all bookings (READ)
 * - GET    /api/bookings/{id}     - Get one booking (READ)
 * - POST   /api/bookings          - Create booking (CREATE)
 * - PUT    /api/bookings/{id}     - Update booking (UPDATE)
 * - DELETE /api/bookings/{id}     - Delete booking (DELETE)
 * 
 * HTTP METHODS:
 * - GET    - Retrieve data (no body)
 * - POST   - Create new resource (has body)
 * - PUT    - Update entire resource (has body)
 * - PATCH  - Partial update (has body)
 * - DELETE - Remove resource (no body)
 * 
 * HTTP STATUS CODES:
 * - 200 OK - Successful GET, PUT, PATCH
 * - 201 Created - Successful POST (resource created)
 * - 204 No Content - Successful DELETE
 * - 400 Bad Request - Invalid input
 * - 404 Not Found - Resource doesn't exist
 * - 500 Internal Server Error - Server error
 * 
 * ANNOTATIONS:
 * @RestController - Combines @Controller + @ResponseBody
 * @RequestMapping - Base URL for all endpoints in this controller
 * @CrossOrigin - Allows requests from frontend (different port)
 */
@RestController
@RequestMapping("/api/bookings")
@CrossOrigin(origins = "*")  // Allow all origins (for development)
@RequiredArgsConstructor
public class BookingController {
    
    /**
     * Injected service - contains business logic
     */
    private final BookingService bookingService;
    
    // =========================================================================
    // CREATE - POST /api/bookings
    // =========================================================================
    
    /**
     * Create a new booking
     * --------------------
     * 
     * @PostMapping - Handles HTTP POST requests
     * @Valid - Triggers validation on the request body
     * @RequestBody - Binds HTTP request body to Java object
     * 
     * Request Body Example:
     * {
     *     "customerId": 1,
     *     "providerId": 2,
     *     "serviceId": 1,
     *     "scheduledDate": "2026-01-15",
     *     "scheduledTime": "10:00:00",
     *     "serviceAddress": "123 Main St, Chennai",
     *     "pincode": "600001",
     *     "description": "Need to fix ceiling fan"
     * }
     */
    @PostMapping
    public ResponseEntity<ApiResponse<BookingDTO.BookingResponse>> createBooking(
            @Valid @RequestBody BookingDTO.CreateBookingRequest request) {
        
        BookingDTO.BookingResponse booking = bookingService.createBooking(request);
        
        return ResponseEntity
                .status(HttpStatus.CREATED)  // 201 Created
                .body(ApiResponse.success("Booking created successfully", booking));
    }
    
    // =========================================================================
    // READ - GET Endpoints
    // =========================================================================
    
    /**
     * Get all bookings
     * ----------------
     * 
     * @GetMapping - Handles HTTP GET requests
     * 
     * URL: GET /api/bookings
     */
    @GetMapping
    public ResponseEntity<ApiResponse<List<BookingDTO.BookingResponse>>> getAllBookings() {
        List<BookingDTO.BookingResponse> bookings = bookingService.getAllBookings();
        return ResponseEntity.ok(ApiResponse.success(bookings));
    }
    
    /**
     * Get booking by ID
     * -----------------
     * 
     * @PathVariable - Extracts value from URL path
     * 
     * URL: GET /api/bookings/1
     * {id} in the URL becomes the method parameter
     */
    @GetMapping("/{id}")
    public ResponseEntity<ApiResponse<BookingDTO.BookingResponse>> getBookingById(
            @PathVariable Long id) {
        
        BookingDTO.BookingResponse booking = bookingService.getBookingById(id);
        return ResponseEntity.ok(ApiResponse.success(booking));
    }
    
    /**
     * Get booking by booking number
     * -----------------------------
     * 
     * URL: GET /api/bookings/number/BK20260105001
     */
    @GetMapping("/number/{bookingNumber}")
    public ResponseEntity<ApiResponse<BookingDTO.BookingResponse>> getBookingByNumber(
            @PathVariable String bookingNumber) {
        
        BookingDTO.BookingResponse booking = bookingService.getBookingByNumber(bookingNumber);
        return ResponseEntity.ok(ApiResponse.success(booking));
    }
    
    /**
     * Get bookings for a customer
     * ---------------------------
     * 
     * URL: GET /api/bookings/customer/1
     */
    @GetMapping("/customer/{customerId}")
    public ResponseEntity<ApiResponse<List<BookingDTO.BookingResponse>>> getBookingsByCustomer(
            @PathVariable Long customerId) {
        
        List<BookingDTO.BookingResponse> bookings = bookingService.getBookingsByCustomerId(customerId);
        return ResponseEntity.ok(ApiResponse.success(bookings));
    }
    
    /**
     * Get bookings for a provider
     * ---------------------------
     * 
     * URL: GET /api/bookings/provider/2
     */
    @GetMapping("/provider/{providerId}")
    public ResponseEntity<ApiResponse<List<BookingDTO.BookingResponse>>> getBookingsByProvider(
            @PathVariable Long providerId) {
        
        List<BookingDTO.BookingResponse> bookings = bookingService.getBookingsByProviderId(providerId);
        return ResponseEntity.ok(ApiResponse.success(bookings));
    }
    
    /**
     * Get bookings by status
     * ----------------------
     * 
     * URL: GET /api/bookings/status/PENDING
     */
    @GetMapping("/status/{status}")
    public ResponseEntity<ApiResponse<List<BookingDTO.BookingResponse>>> getBookingsByStatus(
            @PathVariable Booking.BookingStatus status) {
        
        List<BookingDTO.BookingResponse> bookings = bookingService.getBookingsByStatus(status);
        return ResponseEntity.ok(ApiResponse.success(bookings));
    }
    
    /**
     * Get today's bookings
     * --------------------
     * 
     * URL: GET /api/bookings/today
     */
    @GetMapping("/today")
    public ResponseEntity<ApiResponse<List<BookingDTO.BookingResponse>>> getTodaysBookings() {
        List<BookingDTO.BookingResponse> bookings = bookingService.getTodaysBookings();
        return ResponseEntity.ok(ApiResponse.success(bookings));
    }
    
    /**
     * Search bookings
     * ---------------
     * 
     * @RequestParam - Extracts query parameters from URL
     * 
     * URL: GET /api/bookings/search?keyword=John
     */
    @GetMapping("/search")
    public ResponseEntity<ApiResponse<List<BookingDTO.BookingResponse>>> searchBookings(
            @RequestParam String keyword) {
        
        List<BookingDTO.BookingResponse> bookings = bookingService.searchBookings(keyword);
        return ResponseEntity.ok(ApiResponse.success(bookings));
    }
    
    // =========================================================================
    // UPDATE - PUT/PATCH Endpoints
    // =========================================================================
    
    /**
     * Update booking details
     * ----------------------
     * 
     * @PutMapping - Handles HTTP PUT requests
     * 
     * URL: PUT /api/bookings/1
     * 
     * Request Body Example:
     * {
     *     "scheduledDate": "2026-01-20",
     *     "scheduledTime": "14:00:00",
     *     "description": "Updated description"
     * }
     */
    @PutMapping("/{id}")
    public ResponseEntity<ApiResponse<BookingDTO.BookingResponse>> updateBooking(
            @PathVariable Long id,
            @Valid @RequestBody BookingDTO.UpdateBookingRequest request) {
        
        BookingDTO.BookingResponse booking = bookingService.updateBooking(id, request);
        return ResponseEntity.ok(ApiResponse.success("Booking updated successfully", booking));
    }
    
    /**
     * Update booking status
     * ---------------------
     * 
     * @PatchMapping - For partial updates (just the status)
     * 
     * URL: PATCH /api/bookings/1/status
     * 
     * Request Body Example:
     * {
     *     "status": "CONFIRMED"
     * }
     */
    @PatchMapping("/{id}/status")
    public ResponseEntity<ApiResponse<BookingDTO.BookingResponse>> updateBookingStatus(
            @PathVariable Long id,
            @Valid @RequestBody BookingDTO.UpdateStatusRequest request) {
        
        BookingDTO.BookingResponse booking = bookingService.updateBookingStatus(id, request);
        return ResponseEntity.ok(ApiResponse.success("Status updated to " + request.getStatus(), booking));
    }
    
    // =========================================================================
    // DELETE - DELETE Endpoint
    // =========================================================================
    
    /**
     * Delete a booking
     * ----------------
     * 
     * @DeleteMapping - Handles HTTP DELETE requests
     * 
     * URL: DELETE /api/bookings/1
     */
    @DeleteMapping("/{id}")
    public ResponseEntity<ApiResponse<Void>> deleteBooking(@PathVariable Long id) {
        bookingService.deleteBooking(id);
        return ResponseEntity.ok(ApiResponse.success("Booking deleted successfully"));
    }
    
    // =========================================================================
    // STATISTICS Endpoint
    // =========================================================================
    
    /**
     * Get booking count by status
     * ---------------------------
     * 
     * URL: GET /api/bookings/count/PENDING
     */
    @GetMapping("/count/{status}")
    public ResponseEntity<ApiResponse<Long>> getBookingCount(@PathVariable Booking.BookingStatus status) {
        Long count = bookingService.getBookingCountByStatus(status);
        return ResponseEntity.ok(ApiResponse.success(count));
    }
}
