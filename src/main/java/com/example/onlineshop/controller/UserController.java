package com.example.onlineshop.controller;

import com.example.onlineshop.model.User;
import com.example.onlineshop.security.JwtUtil;
import com.example.onlineshop.service.UserService;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/users")
public class UserController {

    private final UserService userService;

    public UserController(UserService userService) {
        this.userService = userService;
    }

    // REGISTER USER
    @PostMapping("/register")
    public Map<String, String> register(@RequestBody User user) {
        User savedUser = userService.registerUser(user);
        String token = JwtUtil.generateToken(savedUser.getEmail(), savedUser.getRole());
        return Map.of("token", token, "message", "Registration successful");
    }
}
