package com.team.food.dto;

import jakarta.validation.constraints.*;

public record OrderRequest(
        @NotBlank String name,
        @NotBlank @Pattern(regexp = "^[\\d\\s()+.-]{10,}$") String phone,
        @NotBlank String address,
        @NotBlank String city,
        @NotBlank @Pattern(regexp = "\\d{5}") String zip,
        String notes) {}
