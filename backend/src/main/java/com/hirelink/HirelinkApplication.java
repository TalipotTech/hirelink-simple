package com.hirelink;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

/**
 * Main Application Class
 * ----------------------
 * This is the entry point of our Spring Boot application.
 * 
 * @SpringBootApplication is a convenience annotation that includes:
 * - @Configuration: Marks this as a configuration class
 * - @EnableAutoConfiguration: Enables Spring Boot's auto-configuration
 * - @ComponentScan: Scans for components in this package and sub-packages
 */
@SpringBootApplication
public class HirelinkApplication {
    
    /**
     * Main method - the starting point of the application
     * 
     * @param args Command line arguments (not used in our case)
     */
    public static void main(String[] args) {
        // This line starts the Spring Boot application
        SpringApplication.run(HirelinkApplication.class, args);
        
        // Once started, you can access the API at:
        // http://localhost:8080/api/bookings
        System.out.println("\n========================================");
        System.out.println("  HireLink Booking System Started!");
        System.out.println("  API URL: http://localhost:8080/api");
        System.out.println("========================================\n");
    }
}
