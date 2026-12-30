package com.team.food.config;

import com.team.food.model.Dish;
import com.team.food.model.User;
import com.team.food.repository.DishRepository;
import com.team.food.repository.UserRepository;
import java.math.BigDecimal;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;

@Configuration
public class DataSeeder {
    @Bean
    CommandLineRunner seed(UserRepository users, DishRepository dishes) {
        return args -> {
            if (users.count() > 0) return;

            var user = new User();
            user.email = "test@example.com";
            user.passwordHash = new BCryptPasswordEncoder().encode("secret1");
            users.save(user);

            dish(dishes, 1L, 1L, "Double Smash", "12.50", "Mains", false, "double-smash");
            dish(dishes, 2L, 1L, "Parmesan Fries", "5.50", "Sides", true, "parmesan-fries");
            dish(dishes, 3L, 1L, "Hot Honey Chicken", "11.50", "Mains", false, "hot-honey-chicken");
            dish(dishes, 4L, 2L, "Margherita Pizza", "14.00", "Mains", true, "margherita-pizza");
            dish(dishes, 5L, 2L, "Pepperoni Pizza", "16.00", "Mains", false, "pepperoni-pizza");
            dish(dishes, 6L, 2L, "Garlic Knots", "6.50", "Sides", true, "garlic-knots");
            dish(dishes, 7L, 3L, "Spicy Chicken Ramen", "15.00", "Mains", false, "spicy-chicken-ramen");
            dish(dishes, 8L, 3L, "Vegetable Gyoza", "7.00", "Sides", true, "vegetable-gyoza");
            dish(dishes, 9L, 4L, "Carne Asada Tacos", "11.00", "Mains", false, "carne-asada-tacos");
            dish(dishes, 10L, 4L, "Chips and Guacamole", "6.00", "Sides", true, "chips-and-guacamole");
            dish(dishes, 11L, 5L, "Harvest Bowl", "11.50", "Mains", true, "harvest-bowl");
            dish(dishes, 12L, 5L, "Lemonade", "3.50", "Drinks", true, "lemonade");
            dish(dishes, 13L, 6L, "Fried Chicken Basket", "13.00", "Mains", false, "fried-chicken-basket");
            dish(dishes, 14L, 6L, "Buttermilk Biscuit", "3.00", "Sides", true, "buttermilk-biscuit");
        };
    }

    private void dish(DishRepository repo, Long id, Long restaurantId, String name, String price,
                      String category, boolean veg, String image) {
        var d = new Dish();
        d.id = id;
        d.restaurantId = restaurantId;
        d.name = name;
        d.description = name;
        d.price = new BigDecimal(price);
        d.category = category;
        d.veg = veg;
        d.image = "/images/" + image + ".png";
        repo.save(d);
    }
}
