package com.team.food.dto;

import java.math.BigDecimal;
import java.util.List;

public record CartResponse(List<Item> items, BigDecimal subtotal, BigDecimal deliveryFee,
                           BigDecimal serviceFee, BigDecimal total) {
    public record Item(Long id, Long dishId, String name, String description,
                       BigDecimal price, int quantity, String image) {}
}
