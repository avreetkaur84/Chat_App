package com.example.chatapp.dto;

import lombok.*;

import java.time.LocalDateTime;

@Getter
@Setter
@Builder
@AllArgsConstructor
@NoArgsConstructor
public class ChatListResponse {

    private Long groupId;
    private String type; // DIRECT / GROUP
    private String name;

    private String lastMessage;
    private LocalDateTime lastMessageTime;

    private int unreadCount;
}