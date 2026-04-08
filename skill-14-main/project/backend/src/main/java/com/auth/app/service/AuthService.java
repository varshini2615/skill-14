package com.auth.app.service;

import com.auth.app.model.User;
import com.auth.app.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.util.Optional;

@Service
public class AuthService {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private PasswordEncoder passwordEncoder;

    // ─── Register ────────────────────────────────────────────────────────────
    public User register(String username, String email, String rawPassword,
                         String firstName, String lastName) {

        if (userRepository.existsByUsername(username)) {
            throw new RuntimeException("Username already taken.");
        }
        if (userRepository.existsByEmail(email)) {
            throw new RuntimeException("Email already registered.");
        }

        User user = new User();
        user.setUsername(username);
        user.setEmail(email);
        user.setPassword(passwordEncoder.encode(rawPassword));
        user.setFirstName(firstName);
        user.setLastName(lastName);

        return userRepository.save(user);
    }

    // ─── Login ───────────────────────────────────────────────────────────────
    public User login(String username, String rawPassword) {
        Optional<User> opt = userRepository.findByUsername(username);
        if (opt.isEmpty()) {
            throw new RuntimeException("Invalid username or password.");
        }
        User user = opt.get();
        if (!passwordEncoder.matches(rawPassword, user.getPassword())) {
            throw new RuntimeException("Invalid username or password.");
        }
        return user;
    }
}
