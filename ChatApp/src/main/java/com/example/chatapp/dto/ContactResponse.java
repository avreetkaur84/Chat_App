package com.example.chatapp.dto;

import lombok.*;

@Getter
@Setter
@Builder
@AllArgsConstructor
@NoArgsConstructor
public class ContactResponse {

    private Long userId;
    private String username;
    private String profileUrl;
}