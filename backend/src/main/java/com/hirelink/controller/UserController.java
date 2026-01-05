package com.hirelink.controller;

import com.hirelink.dto.ApiResponse;
import com.hirelink.entity.User;
import com.hirelink.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

/**
 * User Controller
 * ---------------
 * Simple controller to get users (for the booking form dropdowns)
 */
@RestController
@RequestMapping("/api/users")
@CrossOrigin(origins = "*")
@RequiredArgsConstructor
public class UserController {
    
    private final UserRepository userRepository;
    
    @GetMapping
    public ResponseEntity<ApiResponse<List<User>>> getAllUsers() {
        List<User> users = userRepository.findAll();
        return ResponseEntity.ok(ApiResponse.success(users));
    }
    
    @GetMapping("/customers")
    public ResponseEntity<ApiResponse<List<User>>> getCustomers() {
        List<User> customers = userRepository.findByUserType(User.UserType.CUSTOMER);
        return ResponseEntity.ok(ApiResponse.success(customers));
    }
    
    @GetMapping("/providers")
    public ResponseEntity<ApiResponse<List<User>>> getProviders() {
        List<User> providers = userRepository.findByUserType(User.UserType.PROVIDER);
        return ResponseEntity.ok(ApiResponse.success(providers));
    }
}
