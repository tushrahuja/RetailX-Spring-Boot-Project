package com.example.onlineshop.service;

import com.example.onlineshop.model.*;
import com.example.onlineshop.repository.*;
import org.springframework.stereotype.Service;

import java.util.Optional;

@Service
public class CartServiceImpl implements CartService {

    private final CartRepository cartRepository;
    private final UserRepository userRepository;
    private final ProductRepository productRepository;

    public CartServiceImpl(CartRepository cartRepository,
                           UserRepository userRepository,
                           ProductRepository productRepository) {
        this.cartRepository = cartRepository;
        this.userRepository = userRepository;
        this.productRepository = productRepository;
    }

    private Cart getOrCreateCart(User user) {
        return cartRepository.findByUser(user)
                .orElseGet(() -> cartRepository.save(new Cart(null, user, new java.util.ArrayList<>())));
    }

    @Override
    public Cart addToCart(String userEmail, Long productId, int quantity) {

        User user = userRepository.findByEmail(userEmail).orElseThrow();
        Cart cart = getOrCreateCart(user);
        Product product = productRepository.findById(productId).orElseThrow();

        Optional<CartItem> existingItem = cart.getItems()
                .stream()
                .filter(i -> i.getProduct().getId().equals(productId))
                .findFirst();

        if (existingItem.isPresent()) {
            existingItem.get().setQuantity(existingItem.get().getQuantity() + quantity);
        } else {
            CartItem item = new CartItem(null, cart, product, quantity);
            cart.getItems().add(item);
        }

        return cartRepository.save(cart);
    }

    @Override
    public Cart updateQuantity(String userEmail, Long productId, int quantity) {

        User user = userRepository.findByEmail(userEmail).orElseThrow();
        Cart cart = getOrCreateCart(user);

        cart.getItems().forEach(item -> {
            if (item.getProduct().getId().equals(productId)) {
                item.setQuantity(quantity);
            }
        });

        return cartRepository.save(cart);
    }

    @Override
    public Cart removeItem(String userEmail, Long productId) {

        User user = userRepository.findByEmail(userEmail).orElseThrow();
        Cart cart = getOrCreateCart(user);

        cart.getItems().removeIf(item -> item.getProduct().getId().equals(productId));

        return cartRepository.save(cart);
    }

    @Override
    public Cart clearCart(String userEmail) {

        User user = userRepository.findByEmail(userEmail).orElseThrow();
        Cart cart = getOrCreateCart(user);
        cart.getItems().clear();

        return cartRepository.save(cart);
    }

    @Override
    public Cart getCart(String userEmail) {

        User user = userRepository.findByEmail(userEmail).orElseThrow();
        return getOrCreateCart(user);
    }
}
