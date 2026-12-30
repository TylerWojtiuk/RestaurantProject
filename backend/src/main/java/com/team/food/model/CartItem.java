package com.team.food.model;

import jakarta.persistence.*;

@Entity
public class CartItem {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    public Long id;
    @ManyToOne(optional = false)
    public User user;
    @ManyToOne(optional = false)
    public Dish dish;
    public int quantity;
}
