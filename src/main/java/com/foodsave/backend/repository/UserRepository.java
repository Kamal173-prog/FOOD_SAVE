package com.foodsave.backend.repository;

import com.foodsave.backend.model.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.Optional;

@Repository
public interface UserRepository extends JpaRepository<User, Long> {
    // Custom query method to look up a user by email during login/registration
    Optional<User> findByEmail(String email);
    
    // Quick helper method to check if an email already exists in the database
    Boolean existsByEmail(String email);
}