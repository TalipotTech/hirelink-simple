package com.hirelink.controller;

import com.hirelink.dto.ApiResponse;
import com.hirelink.entity.ServiceItem;
import com.hirelink.repository.ServiceItemRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

/**
 * Service Controller
 * ------------------
 * Simple controller to get available services
 */
@RestController
@RequestMapping("/api/services")
@CrossOrigin(origins = "*")
@RequiredArgsConstructor
public class ServiceController {
    
    private final ServiceItemRepository serviceItemRepository;
    
    @GetMapping
    public ResponseEntity<ApiResponse<List<ServiceItem>>> getAllServices() {
        List<ServiceItem> services = serviceItemRepository.findAll();
        return ResponseEntity.ok(ApiResponse.success(services));
    }
    
    @GetMapping("/active")
    public ResponseEntity<ApiResponse<List<ServiceItem>>> getActiveServices() {
        List<ServiceItem> services = serviceItemRepository.findByIsActiveTrue();
        return ResponseEntity.ok(ApiResponse.success(services));
    }
    
    @GetMapping("/category/{category}")
    public ResponseEntity<ApiResponse<List<ServiceItem>>> getByCategory(@PathVariable String category) {
        List<ServiceItem> services = serviceItemRepository.findByCategory(category);
        return ResponseEntity.ok(ApiResponse.success(services));
    }
}
