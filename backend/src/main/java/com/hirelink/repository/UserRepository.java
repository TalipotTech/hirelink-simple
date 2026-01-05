package com.hirelink.repository;

import com.hirelink.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

/**
 * User Repository
 * ---------------
 * This interface handles all database operations for the User entity.
 * 
 * WHAT IS A REPOSITORY?
 * A Repository is a mechanism for encapsulating storage, retrieval, and search
 * behavior. It provides an abstraction layer between the database and our code.
 * 
 * JpaRepository<User, Long> means:
 * - User: The entity type this repository manages
 * - Long: The type of the entity's ID field
 * 
 * METHODS PROVIDED BY JpaRepository (no need to implement!):
 * - save(entity) - Insert or update an entity
 * - findById(id) - Find entity by its ID
 * - findAll() - Get all entities
 * - deleteById(id) - Delete entity by ID
 * - count() - Count total entities
 * - existsById(id) - Check if entity exists
 * 
 * @Repository - Marks this as a Spring Data repository
 */
@Repository
public interface UserRepository extends JpaRepository<User, Long> {
    
    /**
     * Find user by email
     * ------------------
     * Spring Data JPA automatically implements this method!
     * The method name follows a convention: findBy + FieldName
     * 
     * Returns Optional<User> because the user might not exist
     */
    Optional<User> findByEmail(String email);
    
    /**
     * Find all users of a specific type
     * ---------------------------------
     * Example: Find all PROVIDERs
     */
    List<User> findByUserType(User.UserType userType);
    
    /**
     * Check if email already exists
     * -----------------------------
     * existsBy + FieldName convention
     */
    boolean existsByEmail(String email);
}
