package com.example.chatapp.dto;

import lombok.*;

import java.time.LocalDateTime;

@Getter
@Setter
@Builder
public class MessageResponse {
    private Long id;
    private Long senderId;
    private String senderName;
    private String content;
    private String messageType;
    private Long sequenceId;
    private LocalDateTime createdAt;
}