package com.foodsave.backend.dto.request;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;
import lombok.Data;

@Data
public class RegisterRequest {

    @NotBlank(message = "Full name is required")
    @Size(min = 2, max = 50, message = "Name must be between 2 and 50 characters")
    private String fullName;

    @NotBlank(message = "Email is required")
    @Email(message = "Please provide a valid email address")
    private String email;

    @NotBlank(message = "Password is required")
    @Size(min = 6, message = "Password must be at least 6 characters long")
    private String password;

    @NotBlank(message = "Phone number is required")
    private String phoneNumber; // <-- Changed from phone to phoneNumber to fix getPhoneNumber()

    @NotBlank(message = "Address is required")
    private String address; // <-- Changed from role/phone to address to fix getAddress()

    @NotBlank(message = "User role is required (DONOR or VOLUNTEER)")
    private String role;
}