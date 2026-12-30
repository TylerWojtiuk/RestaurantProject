package com.team.food.service;

import com.team.food.dto.OrderRequest;
import com.team.food.dto.OrderResponse;
import com.team.food.model.Order;
import com.team.food.model.OrderItem;
import com.team.food.repository.CartItemRepository;
import com.team.food.repository.OrderRepository;
import java.math.BigDecimal;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

@Service
@Transactional
public class OrderService {
    private final OrderRepository orders;
    private final CartItemRepository cart;
    private final CurrentUser currentUser;

    public OrderService(OrderRepository orders, CartItemRepository cart, CurrentUser currentUser) {
        this.orders = orders;
        this.cart = cart;
        this.currentUser = currentUser;
    }

    public OrderResponse place(OrderRequest request) {
        var user = currentUser.get();
        var cartItems = cart.findByUserId(user.id);
        if (cartItems.isEmpty()) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Cart is empty");
        }
        var order = new Order();
        order.user = user;
        order.name = request.name();
        order.phone = request.phone();
        order.address = request.address();
        order.city = request.city();
        order.zip = request.zip();
        order.notes = request.notes();
        order.total = CartService.DELIVERY_FEE.add(CartService.SERVICE_FEE);
        for (var c : cartItems) {
            var item = new OrderItem();
            item.dishId = c.dish.id;
            item.name = c.dish.name;
            item.price = c.dish.price;
            item.quantity = c.quantity;
            order.items.add(item);
            order.total = order.total.add(c.dish.price.multiply(BigDecimal.valueOf(c.quantity)));
        }
        orders.save(order);
        cart.deleteAll(cartItems);
        return new OrderResponse(order.id, order.total);
    }
}
