package com.zoo.userservice.controller;

import com.zoo.userservice.dto.AuthRequest;
import com.zoo.userservice.dto.AuthResponse;
import com.zoo.userservice.repository.UserRepository;
import com.zoo.userservice.utils.JwtUtil;
import com.zoo.userservice.model.User;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.*;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/auth")
public class AuthController {

  @Autowired
  private PasswordEncoder passwordEncoder;

  private final UserRepository userRepo;
  private final JwtUtil jwtUtil;

  public AuthController(UserRepository userRepo, JwtUtil jwtUtil) {
        this.userRepo = userRepo;
        this.jwtUtil = jwtUtil;
  }

  @PostMapping("/login")
  public ResponseEntity<?> login(@RequestBody AuthRequest request) {
    User user = userRepo.findByUsername(request.getUsername());

    if (user == null) {
      return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body("User not found");
    }

    if (!passwordEncoder.matches(request.getPassword(), user.getPassword())) {
      return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body("Invalid credentials");
    }

    String token = jwtUtil.generateToken(user);
    return ResponseEntity.ok(new AuthResponse(token));
  }
}
