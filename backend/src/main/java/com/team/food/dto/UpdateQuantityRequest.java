package com.team.food.dto;

import jakarta.validation.constraints.*;

public record UpdateQuantityRequest(@Min(1) @Max(20) int quantity) {}
