package com.hirelink.entity;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

/**
 * User Entity
 * -----------
 * This class represents the 'users' table in our database.
 * 
 * WHAT IS AN ENTITY?
 * An Entity is a Java class that maps to a database table.
 * Each instance of this class represents one row in the table.
 * 
 * ANNOTATIONS EXPLAINED:
 * @Entity - Marks this class as a JPA entity (database table)
 * @Table - Specifies the table name in the database
 * @Data - Lombok annotation that generates getters, setters, toString, equals, hashCode
 * @NoArgsConstructor - Generates a no-argument constructor
 * @AllArgsConstructor - Generates a constructor with all fields
 */
@Entity
@Table(name = "users")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class User {
    
    /**
     * Primary Key
     * -----------
     * @Id - Marks this field as the primary key
     * @GeneratedValue - Auto-generates the ID value
     * GenerationType.IDENTITY - Uses MySQL's AUTO_INCREMENT
     */
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    /**
     * User's full name
     * ----------------
     * @Column - Customizes the database column
     * nullable = false - This field cannot be NULL in database
     * length = 100 - Maximum 100 characters
     */
    @Column(nullable = false, length = 100)
    private String name;
    
    /**
     * User's email address
     * --------------------
     * unique = true - No two users can have the same email
     */
    @Column(nullable = false, unique = true, length = 150)
    private String email;
    
    /**
     * User's phone number
     * -------------------
     * Used for contact purposes
     */
    @Column(nullable = false, length = 15)
    private String phone;
    
    /**
     * User type
     * ---------
     * Distinguishes between CUSTOMER and PROVIDER
     * @Enumerated - Stores enum as a string in database
     */
    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private UserType userType = UserType.CUSTOMER;
    
    /**
     * Timestamp when user was created
     * -------------------------------
     * Automatically set when the entity is created
     */
    @Column(name = "created_at")
    private LocalDateTime createdAt;
    
    /**
     * This method runs BEFORE the entity is saved for the first time
     * --------------------------------------------------------------
     * @PrePersist - JPA lifecycle callback
     */
    @PrePersist
    protected void onCreate() {
        this.createdAt = LocalDateTime.now();
    }
    
    /**
     * User Type Enum
     * --------------
     * Defines the possible types of users in our system
     */
    public enum UserType {
        CUSTOMER,  // Users who book services
        PROVIDER   // Users who provide services
    }
}
