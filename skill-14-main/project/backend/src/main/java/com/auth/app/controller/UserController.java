package com.auth.app.controller;

import com.auth.app.model.User;
import com.auth.app.service.UserService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDateTime;
import java.util.Map;

@RestController
@RequestMapping("/api/users")
@CrossOrigin(origins = "http://localhost:3000")
public class UserController {

    @Autowired
    private UserService userService;

    // ─── GET /api/users/{id}  → full profile ─────────────────────────────────
    @GetMapping("/{id}")
    public ResponseEntity<?> getUserById(@PathVariable Long id) {
        try {
            User user = userService.getUserById(id);
            // Return profile without exposing the hashed password
            return ResponseEntity.ok(Map.of(
                "id",        user.getId(),
                "username",  user.getUsername(),
                "email",     user.getEmail(),
                "firstName", user.getFirstName(),
                "lastName",  user.getLastName(),
                "createdAt", user.getCreatedAt() != null
                                 ? user.getCreatedAt().toString()
                                 : LocalDateTime.now().toString()
            ));
        } catch (RuntimeException ex) {
            return ResponseEntity.status(404)
                    .body(Map.of("message", ex.getMessage()));
        }
    }
}
