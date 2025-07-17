package com.skopje.project.service;

import com.skopje.project.dto.LoginDto;
import com.skopje.project.persistence.entity.User;

import java.util.Map;

public interface AuthServiceI {
    Map<String, Object> login(LoginDto loginDto);
    Map<String, Object> register(LoginDto registerDto);
    User getUserProfile(Long userId);
    void logout(String token);
    String generateAccessToken(User user);
    String generateRefreshToken(User user);
    boolean validateToken(String token);
    User getUserFromToken(String token);
}
