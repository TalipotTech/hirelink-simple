package com.hirelink.config;

import com.hirelink.entity.Booking;
import com.hirelink.entity.ServiceItem;
import com.hirelink.entity.User;
import com.hirelink.repository.BookingRepository;
import com.hirelink.repository.ServiceItemRepository;
import com.hirelink.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalTime;

/**
 * Data Initializer
 * ================
 * 
 * This class runs automatically when the application starts.
 * It creates sample data for testing and demonstration.
 * 
 * @Component - Marks this as a Spring-managed component
 * CommandLineRunner - Spring runs the run() method after startup
 * 
 * WHY DO WE NEED THIS?
 * - Provides sample data for testing the API
 * - Useful for demos and development
 * - Ensures the app has data to work with immediately
 */
@Component
@RequiredArgsConstructor
public class DataInitializer implements CommandLineRunner {
    
    private final UserRepository userRepository;
    private final ServiceItemRepository serviceItemRepository;
    private final BookingRepository bookingRepository;
    
    /**
     * This method runs automatically after Spring Boot starts
     */
    @Override
    public void run(String... args) {
        // Only initialize if database is empty
        if (userRepository.count() == 0) {
            System.out.println("\n>>> Initializing sample data...\n");
            
            createSampleUsers();
            createSampleServices();
            createSampleBookings();
            
            System.out.println(">>> Sample data created successfully!\n");
            printSampleData();
        } else {
            System.out.println("\n>>> Database already has data. Skipping initialization.\n");
        }
    }
    
    /**
     * Create sample users (customers and providers)
     */
    private void createSampleUsers() {
        // Create customers
        User customer1 = new User();
        customer1.setName("Rahul Sharma");
        customer1.setEmail("rahul@example.com");
        customer1.setPhone("9876543210");
        customer1.setUserType(User.UserType.CUSTOMER);
        userRepository.save(customer1);
        
        User customer2 = new User();
        customer2.setName("Priya Patel");
        customer2.setEmail("priya@example.com");
        customer2.setPhone("9876543211");
        customer2.setUserType(User.UserType.CUSTOMER);
        userRepository.save(customer2);
        
        User customer3 = new User();
        customer3.setName("Amit Kumar");
        customer3.setEmail("amit@example.com");
        customer3.setPhone("9876543212");
        customer3.setUserType(User.UserType.CUSTOMER);
        userRepository.save(customer3);
        
        // Create providers
        User provider1 = new User();
        provider1.setName("Ramesh Electrician");
        provider1.setEmail("ramesh@provider.com");
        provider1.setPhone("9876543220");
        provider1.setUserType(User.UserType.PROVIDER);
        userRepository.save(provider1);
        
        User provider2 = new User();
        provider2.setName("Suresh Plumber");
        provider2.setEmail("suresh@provider.com");
        provider2.setPhone("9876543221");
        provider2.setUserType(User.UserType.PROVIDER);
        userRepository.save(provider2);
        
        User provider3 = new User();
        provider3.setName("Mahesh Carpenter");
        provider3.setEmail("mahesh@provider.com");
        provider3.setPhone("9876543222");
        provider3.setUserType(User.UserType.PROVIDER);
        userRepository.save(provider3);
        
        System.out.println("   Created 3 customers and 3 providers");
    }
    
    /**
     * Create sample services
     */
    private void createSampleServices() {
        // Electrical Services
        ServiceItem s1 = new ServiceItem();
        s1.setName("Fan Installation");
        s1.setDescription("Installation of ceiling fan including wiring");
        s1.setCategory("Electrical");
        s1.setPrice(new BigDecimal("300.00"));
        s1.setDurationMinutes(60);
        serviceItemRepository.save(s1);
        
        ServiceItem s2 = new ServiceItem();
        s2.setName("Switch Board Repair");
        s2.setDescription("Repair or replace faulty switch boards");
        s2.setCategory("Electrical");
        s2.setPrice(new BigDecimal("250.00"));
        s2.setDurationMinutes(45);
        serviceItemRepository.save(s2);
        
        // Plumbing Services
        ServiceItem s3 = new ServiceItem();
        s3.setName("Pipe Leak Repair");
        s3.setDescription("Fix leaking pipes and faucets");
        s3.setCategory("Plumbing");
        s3.setPrice(new BigDecimal("400.00"));
        s3.setDurationMinutes(90);
        serviceItemRepository.save(s3);
        
        ServiceItem s4 = new ServiceItem();
        s4.setName("Drain Cleaning");
        s4.setDescription("Clean blocked drains and pipes");
        s4.setCategory("Plumbing");
        s4.setPrice(new BigDecimal("350.00"));
        s4.setDurationMinutes(60);
        serviceItemRepository.save(s4);
        
        // Carpentry Services
        ServiceItem s5 = new ServiceItem();
        s5.setName("Door Repair");
        s5.setDescription("Repair squeaky or damaged doors");
        s5.setCategory("Carpentry");
        s5.setPrice(new BigDecimal("500.00"));
        s5.setDurationMinutes(120);
        serviceItemRepository.save(s5);
        
        ServiceItem s6 = new ServiceItem();
        s6.setName("Furniture Assembly");
        s6.setDescription("Assemble new furniture items");
        s6.setCategory("Carpentry");
        s6.setPrice(new BigDecimal("600.00"));
        s6.setDurationMinutes(180);
        serviceItemRepository.save(s6);
        
        System.out.println("   Created 6 services (Electrical, Plumbing, Carpentry)");
    }
    
    /**
     * Create sample bookings
     */
    private void createSampleBookings() {
        // Get users and services
        User customer1 = userRepository.findByEmail("rahul@example.com").orElseThrow();
        User customer2 = userRepository.findByEmail("priya@example.com").orElseThrow();
        User provider1 = userRepository.findByEmail("ramesh@provider.com").orElseThrow();
        User provider2 = userRepository.findByEmail("suresh@provider.com").orElseThrow();
        
        ServiceItem fanService = serviceItemRepository.findByNameContainingIgnoreCase("Fan").get(0);
        ServiceItem pipeService = serviceItemRepository.findByNameContainingIgnoreCase("Pipe").get(0);
        
        // Booking 1 - Pending
        Booking b1 = new Booking();
        b1.setCustomer(customer1);
        b1.setProvider(provider1);
        b1.setService(fanService);
        b1.setScheduledDate(LocalDate.now().plusDays(2));
        b1.setScheduledTime(LocalTime.of(10, 0));
        b1.setServiceAddress("123 MG Road, Anna Nagar, Chennai");
        b1.setPincode("600040");
        b1.setDescription("Ceiling fan not working properly, making noise");
        b1.setTotalAmount(fanService.getPrice());
        b1.setStatus(Booking.BookingStatus.PENDING);
        bookingRepository.save(b1);
        
        // Booking 2 - Confirmed
        Booking b2 = new Booking();
        b2.setCustomer(customer2);
        b2.setProvider(provider2);
        b2.setService(pipeService);
        b2.setScheduledDate(LocalDate.now().plusDays(1));
        b2.setScheduledTime(LocalTime.of(14, 30));
        b2.setServiceAddress("456 Beach Road, Besant Nagar, Chennai");
        b2.setPincode("600090");
        b2.setDescription("Bathroom pipe is leaking");
        b2.setTotalAmount(pipeService.getPrice());
        b2.setStatus(Booking.BookingStatus.CONFIRMED);
        bookingRepository.save(b2);
        
        // Booking 3 - Completed
        Booking b3 = new Booking();
        b3.setCustomer(customer1);
        b3.setProvider(provider1);
        b3.setService(fanService);
        b3.setScheduledDate(LocalDate.now().minusDays(3));
        b3.setScheduledTime(LocalTime.of(9, 0));
        b3.setServiceAddress("123 MG Road, Anna Nagar, Chennai");
        b3.setPincode("600040");
        b3.setDescription("Install new ceiling fan in bedroom");
        b3.setTotalAmount(fanService.getPrice());
        b3.setStatus(Booking.BookingStatus.COMPLETED);
        bookingRepository.save(b3);
        
        System.out.println("   Created 3 sample bookings (PENDING, CONFIRMED, COMPLETED)");
    }
    
    /**
     * Print summary of created data
     */
    private void printSampleData() {
        System.out.println("========================================");
        System.out.println("  SAMPLE DATA SUMMARY");
        System.out.println("========================================");
        System.out.println("  Users: " + userRepository.count());
        System.out.println("    - Customers: " + userRepository.findByUserType(User.UserType.CUSTOMER).size());
        System.out.println("    - Providers: " + userRepository.findByUserType(User.UserType.PROVIDER).size());
        System.out.println("  Services: " + serviceItemRepository.count());
        System.out.println("  Bookings: " + bookingRepository.count());
        System.out.println("========================================");
        System.out.println("\n  Test the API at: http://localhost:8080/api/bookings\n");
    }
}
