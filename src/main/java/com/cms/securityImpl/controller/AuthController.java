package com.cms.securityImpl.controller;

import com.cms.securityImpl.dto.LoginRequest;
import com.cms.securityImpl.dto.RefreshTokenRequest;
import com.cms.securityImpl.dto.RegisterRequest;
import com.cms.securityImpl.dto.TokenPair;
import com.cms.securityImpl.service.AuthService;
import jakarta.validation.Valid;               // ← THIS WAS MISSING
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/auth")
@RequiredArgsConstructor
@CrossOrigin
public class AuthController {

    private final AuthService authService;

    @PostMapping("/register")
    public ResponseEntity<String> register(@Valid @RequestBody RegisterRequest request) {
        authService.registerUser(request);
        return ResponseEntity.ok("User registered successfully");
    }

//    @PostMapping("/login")
//    public ResponseEntity<TokenPair> login(@Valid @RequestBody LoginRequest request) {
//        return ResponseEntity.ok(authService.login(request));
//    }

    @PostMapping("/refresh-token")
    public ResponseEntity<TokenPair> refresh(@Valid @RequestBody RefreshTokenRequest request) {
        return ResponseEntity.ok(authService.refreshToken(request));
    }
}