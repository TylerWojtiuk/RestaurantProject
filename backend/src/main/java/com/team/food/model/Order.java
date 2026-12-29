package com.team.food.model;

import jakarta.persistence.*;
import java.math.BigDecimal;
import java.time.Instant;
import java.util.ArrayList;
import java.util.List;

@Entity
@Table(name = "orders")
public class Order {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    public Long id;
    @ManyToOne(optional = false)
    public User user;
    @OneToMany(cascade = CascadeType.ALL)
    @JoinColumn(name = "order_id")
    public List<OrderItem> items = new ArrayList<>();
    public String name;
    public String phone;
    public String address;
    public String city;
    public String zip;
    public String notes;
    public BigDecimal total;
    public Instant createdAt = Instant.now();
}
