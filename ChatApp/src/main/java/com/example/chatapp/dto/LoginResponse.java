package com.example.chatapp.dto;

import lombok.*;

@Getter
@Setter
@AllArgsConstructor
@NoArgsConstructor
@Builder
public class LoginResponse {

    private String token;
    private String type = "Bearer";

    private Long userId;
    private String username;
    private String email;
}