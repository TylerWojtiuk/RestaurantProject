package com.team.food.service;

import com.team.food.model.User;
import com.team.food.repository.UserRepository;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;

@Service
public class CurrentUser {
    private final UserRepository users;

    public CurrentUser(UserRepository users) {
        this.users = users;
    }

    // TEMPORARY: falls back to the test user until JWT login exists. Remove the fallback then.
    public User get() {
        var auth = SecurityContextHolder.getContext().getAuthentication();
        String email = auth == null ? "" : auth.getName();
        return users.findByEmail(email)
                .orElseGet(() -> users.findByEmail("test@example.com").orElseThrow());
    }
}
