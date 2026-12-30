package com.team.food.model;

import jakarta.persistence.*;
import java.math.BigDecimal;

@Entity
public class Dish {
    @Id
    public Long id;
    public Long restaurantId;
    public String name;
    public String description;
    public BigDecimal price;
    public String category;
    public boolean veg;
    public String image;
}
