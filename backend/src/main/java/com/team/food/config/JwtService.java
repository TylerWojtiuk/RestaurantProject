package com.team.food.config;

import io.jsonwebtoken.Jwts;
import io.jsonwebtoken.security.Keys;
import java.nio.charset.StandardCharsets;
import java.util.Date;
import javax.crypto.SecretKey;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;

@Service
public class JwtService {
    private static final long ONE_DAY_MS = 24 * 60 * 60 * 1000;
    private final SecretKey key;

    // The default secret is for development only. It must be at least 32 characters.
    public JwtService(@Value("${jwt.secret:dev-only-secret-change-me-before-deploying}") String secret) {
        this.key = Keys.hmacShaKeyFor(secret.getBytes(StandardCharsets.UTF_8));
    }

    public String createToken(String email) {
        var now = System.currentTimeMillis();
        return Jwts.builder()
                .subject(email)
                .issuedAt(new Date(now))
                .expiration(new Date(now + ONE_DAY_MS))
                .signWith(key)
                .compact();
    }

    // Throws if the token is invalid or expired
    public String readEmail(String token) {
        return Jwts.parser().verifyWith(key).build()
                .parseSignedClaims(token).getPayload().getSubject();
    }
}
