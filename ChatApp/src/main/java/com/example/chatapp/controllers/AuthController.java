package com.example.chatapp.controllers;

import com.example.chatapp.dto.LoginRequest;
import com.example.chatapp.dto.LoginResponse;
import com.example.chatapp.dto.SignupRequest;
import com.example.chatapp.dto.SignupResponse;
import com.example.chatapp.service.AuthService;
import lombok.RequiredArgsConstructor;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/auth")
@RequiredArgsConstructor
public class AuthController {
    @Autowired
    private AuthService authService;

    @PostMapping("/register")
    public ResponseEntity<SignupResponse> register(@RequestBody SignupRequest request) {
        System.out.println("Entered Auth Register Service");
        SignupResponse response = authService.registerService(request);
        return ResponseEntity.ok(response);
    }

    @PostMapping("/login")
    public ResponseEntity<LoginResponse> login(@RequestBody LoginRequest request) {
        LoginResponse response = authService.loginService(request);
        return ResponseEntity.ok(response);
    }
}