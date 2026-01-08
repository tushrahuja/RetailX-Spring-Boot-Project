package com.example.onlineshop.service;

import com.example.onlineshop.model.Cart;

public interface CartService {

    Cart addToCart(String userEmail, Long productId, int quantity);

    Cart updateQuantity(String userEmail, Long productId, int quantity);

    Cart removeItem(String userEmail, Long productId);

    Cart clearCart(String userEmail);

    Cart getCart(String userEmail);
}
