package com.example.onlineshop.controller;

import com.example.onlineshop.model.Cart;
import com.example.onlineshop.service.CartService;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/cart")
@PreAuthorize("hasRole('CUSTOMER')")
public class CartController {

    private final CartService cartService;

    public CartController(CartService cartService) {
        this.cartService = cartService;
    }

    @PostMapping("/add/{productId}")
    public Cart addToCart(@PathVariable Long productId,
                          @RequestParam int quantity,
                          Authentication auth) {
        return cartService.addToCart(auth.getName(), productId, quantity);
    }

    @PutMapping("/update/{productId}")
    public Cart updateQuantity(@PathVariable Long productId,
                               @RequestParam int quantity,
                               Authentication auth) {
        return cartService.updateQuantity(auth.getName(), productId, quantity);
    }

    @DeleteMapping("/remove/{productId}")
    public Cart removeItem(@PathVariable Long productId,
                           Authentication auth) {
        return cartService.removeItem(auth.getName(), productId);
    }

    @DeleteMapping("/clear")
    public Cart clearCart(Authentication auth) {
        return cartService.clearCart(auth.getName());
    }

    @GetMapping
    public Cart viewCart(Authentication auth) {
        return cartService.getCart(auth.getName());
    }
}
