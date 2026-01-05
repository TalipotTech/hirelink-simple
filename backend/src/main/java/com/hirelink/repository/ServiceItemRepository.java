package com.hirelink.repository;

import com.hirelink.entity.ServiceItem;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

/**
 * ServiceItem Repository
 * ----------------------
 * Handles database operations for ServiceItem entity.
 */
@Repository
public interface ServiceItemRepository extends JpaRepository<ServiceItem, Long> {
    
    /**
     * Find services by category
     * -------------------------
     * Example: Find all "Electrical" services
     */
    List<ServiceItem> findByCategory(String category);
    
    /**
     * Find all active services
     * ------------------------
     * Only returns services that are available for booking
     */
    List<ServiceItem> findByIsActiveTrue();
    
    /**
     * Find active services in a category
     * ----------------------------------
     * Combines two conditions
     */
    List<ServiceItem> findByCategoryAndIsActiveTrue(String category);
    
    /**
     * Search services by name (case-insensitive)
     * ------------------------------------------
     * 'Containing' creates a LIKE %value% query
     * 'IgnoreCase' makes it case-insensitive
     */
    List<ServiceItem> findByNameContainingIgnoreCase(String keyword);
}
