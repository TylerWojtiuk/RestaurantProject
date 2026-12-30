package com.team.food.dto;

import jakarta.validation.constraints.*;

public record AddCartItemRequest(@NotNull Long dishId, @Min(1) @Max(20) int quantity) {}
