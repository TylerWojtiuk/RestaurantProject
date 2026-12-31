package com.team.food.service;

import com.team.food.config.JwtService;
import com.team.food.dto.LoginRequest;
import com.team.food.dto.LoginResponse;
import com.team.food.dto.UserResponse;
import com.team.food.repository.UserRepository;
import org.springframework.http.HttpStatus;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

@Service
public class AuthService {
    private final UserRepository users;
    private final PasswordEncoder encoder;
    private final JwtService jwt;

    public AuthService(UserRepository users, PasswordEncoder encoder, JwtService jwt) {
        this.users = users;
        this.encoder = encoder;
        this.jwt = jwt;
    }

    public LoginResponse login(LoginRequest request) {
        var user = users.findByEmail(request.email())
                .filter(u -> encoder.matches(request.password(), u.passwordHash))
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.UNAUTHORIZED, "Invalid email or password"));
        return new LoginResponse(jwt.createToken(user.email), new UserResponse(user.id, user.email));
    }
}
