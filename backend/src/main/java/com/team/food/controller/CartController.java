package com.team.food.controller;

import com.team.food.dto.*;
import com.team.food.service.CartService;
import jakarta.validation.Valid;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/cart")
public class CartController {
    private final CartService service;

    public CartController(CartService service) {
        this.service = service;
    }

    @GetMapping
    public CartResponse get() {
        return service.getCart();
    }

    @PostMapping("/items")
    public CartResponse add(@Valid @RequestBody AddCartItemRequest request) {
        return service.add(request.dishId(), request.quantity());
    }

    @PutMapping("/items/{id}")
    public CartResponse update(@PathVariable("id") Long id, @Valid @RequestBody UpdateQuantityRequest request) {
        return service.update(id, request.quantity());
    }

    @DeleteMapping("/items/{id}")
    public CartResponse remove(@PathVariable("id") Long id) {
        return service.remove(id);
    }
}
