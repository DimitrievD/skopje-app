package com.skopje.project.service;

import com.skopje.project.dto.LoginDto;
import com.skopje.project.persistence.entity.User;
import com.skopje.project.persistence.repo.UserRepository;
import io.jsonwebtoken.Claims;
import io.jsonwebtoken.Jwts;
import io.jsonwebtoken.security.Keys;

import javax.crypto.SecretKey;
import java.security.Key;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.security.Key;
import java.time.LocalDateTime;
import java.time.ZoneId;
import java.util.Date;
import java.util.HashMap;
import java.util.Map;
import java.util.Optional;

@Service
@RequiredArgsConstructor
@Slf4j
@Transactional
public class AuthService implements AuthServiceI {

    private final UserRepository userRepository;
    private final BCryptPasswordEncoder passwordEncoder = new BCryptPasswordEncoder();

    @Value("${app.jwt.secret:mySecretKey123456789012345678901234567890}")
    private String jwtSecret;

    @Value("${app.jwt.expiration:86400}")
    private int jwtExpirationInSeconds;

    @Value("${app.jwt.refresh-expiration:604800}")
    private int refreshExpirationInSeconds;

    private SecretKey getSigningKey() {
        return Keys.hmacShaKeyFor(jwtSecret.getBytes());
    }

    @Override
    public Map<String, Object> login(LoginDto loginDto) {
        try {
            Optional<User> userOpt = userRepository.findByEmail(loginDto.getEmail());
            
            if (userOpt.isEmpty()) {
                return null;
            }
            
            User user = userOpt.get();
            
            if (!passwordEncoder.matches(loginDto.getPassword(), user.getPassword())) {
                return null;
            }
            
            String accessToken = generateAccessToken(user);
            String refreshToken = generateRefreshToken(user);
            
            Map<String, Object> result = new HashMap<>();
            result.put("accessToken", accessToken);
            result.put("refreshToken", refreshToken);
            result.put("user", createUserResponse(user));
            result.put("tokenType", "Bearer");
            result.put("expiresIn", jwtExpirationInSeconds);
            
            return result;
        } catch (Exception e) {
            log.error("Error during login", e);
            throw new RuntimeException("Login failed: " + e.getMessage());
        }
    }

    @Override
    public Map<String, Object> register(LoginDto registerDto) {
        try {
            // Check if user already exists
            if (userRepository.findByEmail(registerDto.getEmail()).isPresent()) {
                throw new RuntimeException("User with email " + registerDto.getEmail() + " already exists");
            }
            
            // Create new user
            User user = new User();
            user.setEmail(registerDto.getEmail());
            user.setPassword(passwordEncoder.encode(registerDto.getPassword()));
            user.setRole("USER");
            user.setEmailVerified(false);
            user.setCreatedAt(LocalDateTime.now());
            user.setUpdatedAt(LocalDateTime.now());
            
            user = userRepository.save(user);
            
            String accessToken = generateAccessToken(user);
            String refreshToken = generateRefreshToken(user);
            
            Map<String, Object> result = new HashMap<>();
            result.put("accessToken", accessToken);
            result.put("refreshToken", refreshToken);
            result.put("user", createUserResponse(user));
            result.put("tokenType", "Bearer");
            result.put("expiresIn", jwtExpirationInSeconds);
            
            return result;
        } catch (Exception e) {
            log.error("Error during registration", e);
            throw new RuntimeException("Registration failed: " + e.getMessage());
        }
    }

    @Override
    public User getUserProfile(Long userId) {
        return userRepository.findById(userId.toString()).orElse(null);
    }

    @Override
    public void logout(String token) {
        // For now, we'll just log the logout
        // In a production system, you'd want to maintain a blacklist of tokens
        log.info("User logged out with token: {}", token.substring(0, Math.min(20, token.length())));
    }

    @Override
    public String generateAccessToken(User user) {
        Date now = new Date();
        Date expiryDate = new Date(now.getTime() + jwtExpirationInSeconds * 1000L);

        return Jwts.builder()
                .setSubject(user.getId())
                .setIssuedAt(now)
                .setExpiration(expiryDate)
                .claim("email", user.getEmail())
                .claim("role", user.getRole())
                .claim("type", "access")
                .signWith(getSigningKey())
                .compact();
    }

    @Override
    public String generateRefreshToken(User user) {
        Date now = new Date();
        Date expiryDate = new Date(now.getTime() + refreshExpirationInSeconds * 1000L);

        return Jwts.builder()
                .setSubject(user.getId())
                .setIssuedAt(now)
                .setExpiration(expiryDate)
                .claim("type", "refresh")
                .signWith(getSigningKey())
                .compact();
    }

    @Override
    public boolean validateToken(String token) {
        try {
            Jwts.parser()
                    .verifyWith(getSigningKey())
                    .build()
                    .parseSignedClaims(token);
            return true;
        } catch (Exception e) {
            log.error("Token validation failed", e);
            return false;
        }
    }

    @Override
    public User getUserFromToken(String token) {
        try {
            Claims claims = Jwts.parser()
                    .verifyWith(getSigningKey())
                    .build()
                    .parseSignedClaims(token)
                    .getPayload();

            String userId = claims.getSubject();
            return userRepository.findById(userId).orElse(null);
        } catch (Exception e) {
            log.error("Error extracting user from token", e);
            return null;
        }
    }

    private Map<String, Object> createUserResponse(User user) {
        Map<String, Object> userResponse = new HashMap<>();
        userResponse.put("id", user.getId());
        userResponse.put("email", user.getEmail());
        userResponse.put("username", user.getUsername());
        userResponse.put("firstName", user.getFirstName());
        userResponse.put("lastName", user.getLastName());
        userResponse.put("role", user.getRole());
        userResponse.put("avatarUrl", user.getAvatarUrl());
        userResponse.put("isEmailVerified", user.isEmailVerified());
        return userResponse;
    }
}
