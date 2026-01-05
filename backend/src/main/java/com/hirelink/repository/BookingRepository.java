package com.hirelink.repository;

import com.hirelink.entity.Booking;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.time.LocalDate;
import java.util.List;
import java.util.Optional;

/**
 * Booking Repository
 * ==================
 * This is the main repository for our Booking feature.
 * It demonstrates various ways to query data in Spring Data JPA.
 * 
 * QUERY METHODS IN SPRING DATA JPA:
 * 1. Method Name Queries - Spring generates SQL from method names
 * 2. @Query Annotation - Write custom JPQL or native SQL
 * 3. Named Queries - Predefined queries in the entity
 */
@Repository
public interface BookingRepository extends JpaRepository<Booking, Long> {
    
    // =========================================================================
    // METHOD NAME QUERIES
    // =========================================================================
    // Spring Data JPA automatically creates the implementation based on
    // the method name. Just follow the naming convention!
    
    /**
     * Find booking by its unique booking number
     */
    Optional<Booking> findByBookingNumber(String bookingNumber);
    
    /**
     * Find all bookings for a specific customer
     * -----------------------------------------
     * 'Customer_Id' navigates the relationship: booking.customer.id
     */
    List<Booking> findByCustomerId(Long customerId);
    
    /**
     * Find all bookings for a specific provider
     */
    List<Booking> findByProviderId(Long providerId);
    
    /**
     * Find bookings by status
     */
    List<Booking> findByStatus(Booking.BookingStatus status);
    
    /**
     * Find bookings for a customer with specific status
     * -------------------------------------------------
     * Multiple conditions with 'And'
     */
    List<Booking> findByCustomerIdAndStatus(Long customerId, Booking.BookingStatus status);
    
    /**
     * Find bookings scheduled on a specific date
     */
    List<Booking> findByScheduledDate(LocalDate date);
    
    /**
     * Find bookings between two dates
     * -------------------------------
     * 'Between' creates a range query
     */
    List<Booking> findByScheduledDateBetween(LocalDate startDate, LocalDate endDate);
    
    /**
     * Find upcoming bookings (scheduled date >= today)
     * ------------------------------------------------
     * 'GreaterThanEqual' creates a >= comparison
     */
    List<Booking> findByScheduledDateGreaterThanEqualOrderByScheduledDateAsc(LocalDate date);
    
    // =========================================================================
    // CUSTOM JPQL QUERIES
    // =========================================================================
    // When method names become too complex, use @Query annotation
    // JPQL (Java Persistence Query Language) uses entity names, not table names
    
    /**
     * Find all bookings for a customer ordered by date (newest first)
     * ---------------------------------------------------------------
     * @Query - Allows writing custom JPQL queries
     * :customerId - Named parameter (matches @Param)
     */
    @Query("SELECT b FROM Booking b WHERE b.customer.id = :customerId ORDER BY b.createdAt DESC")
    List<Booking> findCustomerBookingsOrderedByDate(@Param("customerId") Long customerId);
    
    /**
     * Find all pending bookings for a provider
     * ----------------------------------------
     * Multiple conditions in JPQL
     */
    @Query("SELECT b FROM Booking b WHERE b.provider.id = :providerId AND b.status = 'PENDING'")
    List<Booking> findPendingBookingsForProvider(@Param("providerId") Long providerId);
    
    /**
     * Count bookings by status
     * ------------------------
     * Aggregate function example
     */
    @Query("SELECT COUNT(b) FROM Booking b WHERE b.status = :status")
    Long countByBookingStatus(@Param("status") Booking.BookingStatus status);
    
    /**
     * Search bookings by customer name or service name
     * ------------------------------------------------
     * Join across multiple entities
     */
    @Query("SELECT b FROM Booking b " +
           "WHERE LOWER(b.customer.name) LIKE LOWER(CONCAT('%', :keyword, '%')) " +
           "OR LOWER(b.service.name) LIKE LOWER(CONCAT('%', :keyword, '%'))")
    List<Booking> searchBookings(@Param("keyword") String keyword);
}
