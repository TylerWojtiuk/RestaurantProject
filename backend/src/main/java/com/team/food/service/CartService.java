package com.team.food.service;

import com.team.food.dto.CartResponse;
import com.team.food.model.CartItem;
import com.team.food.repository.CartItemRepository;
import com.team.food.repository.DishRepository;
import java.math.BigDecimal;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

@Service
@Transactional
public class CartService {
    public static final BigDecimal DELIVERY_FEE = new BigDecimal("2.49");
    public static final BigDecimal SERVICE_FEE = new BigDecimal("1.60");

    private final CartItemRepository cart;
    private final DishRepository dishes;
    private final CurrentUser currentUser;

    public CartService(CartItemRepository cart, DishRepository dishes, CurrentUser currentUser) {
        this.cart = cart;
        this.dishes = dishes;
        this.currentUser = currentUser;
    }

    public CartResponse getCart() {
        var items = cart.findByUserId(currentUser.get().id).stream()
                .map(i -> new CartResponse.Item(i.id, i.dish.id, i.dish.name, i.dish.description,
                        i.dish.price, i.quantity, i.dish.image))
                .toList();
        BigDecimal subtotal = items.stream()
                .map(i -> i.price().multiply(BigDecimal.valueOf(i.quantity())))
                .reduce(BigDecimal.ZERO, BigDecimal::add);
        BigDecimal total = items.isEmpty() ? BigDecimal.ZERO
                : subtotal.add(DELIVERY_FEE).add(SERVICE_FEE);
        return new CartResponse(items, subtotal, DELIVERY_FEE, SERVICE_FEE, total);
    }

    public CartResponse add(Long dishId, int quantity) {
        var user = currentUser.get();
        var dish = dishes.findById(dishId).orElseThrow(() -> notFound("Dish not found"));
        var item = cart.findByUserIdAndDishId(user.id, dishId).orElseGet(() -> {
            var created = new CartItem();
            created.user = user;
            created.dish = dish;
            return created;
        });
        item.quantity = Math.min(20, item.quantity + quantity);
        cart.save(item);
        return getCart();
    }

    public CartResponse update(Long id, int quantity) {
        find(id).quantity = quantity;
        return getCart();
    }

    public CartResponse remove(Long id) {
        cart.delete(find(id));
        return getCart();
    }

    // Only finds items that belong to the current user
    private CartItem find(Long id) {
        return cart.findByIdAndUserId(id, currentUser.get().id)
                .orElseThrow(() -> notFound("Cart item not found"));
    }

    private ResponseStatusException notFound(String message) {
        return new ResponseStatusException(HttpStatus.NOT_FOUND, message);
    }
}
