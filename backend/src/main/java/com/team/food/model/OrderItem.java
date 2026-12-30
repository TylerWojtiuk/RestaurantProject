package com.team.food.model;

import jakarta.persistence.*;
import java.math.BigDecimal;

@Entity
public class OrderItem {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    public Long id;
    public Long dishId;
    public String name;
    public BigDecimal price;
    public int quantity;
}
