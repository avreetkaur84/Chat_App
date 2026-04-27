package com.example.chatapp.controllers;

import com.example.chatapp.dto.ChatMessageResponse;
import com.example.chatapp.dto.MessageResponse;
import com.example.chatapp.dto.SendMessageRequest;
import com.example.chatapp.entity.ChatMessage;
import com.example.chatapp.entity.UserEntity;
import com.example.chatapp.repositories.UserRepository;
import com.example.chatapp.service.MessageService;
import lombok.RequiredArgsConstructor;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.messaging.handler.annotation.MessageMapping;
import org.springframework.messaging.handler.annotation.Payload;
import org.springframework.messaging.handler.annotation.SendTo;
import org.springframework.messaging.simp.SimpMessagingTemplate;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.*;

import java.security.Principal;
import java.util.List;

@RestController
@RequestMapping("/api/message")
@RequiredArgsConstructor
public class MessageController {

    private final MessageService messageService;

    @Autowired
    private UserRepository userRepository;

    private final SimpMessagingTemplate messagingTemplate;

    @MessageMapping("/send")
    public void sendMessage(
            @Payload SendMessageRequest request,
            Principal principal
    ) {
        String username = principal.getName();

        System.out.println("Username: " + username);

        UserEntity user = userRepository.findByUsername(username)
                .orElseThrow(() -> new RuntimeException("User not found"));

        ChatMessage saved = messageService.sendMessage(
                user.getUserId(),
                request.getGroupId(),
                request.getContent(),
                request.getMessageType()
        );

        ChatMessageResponse response = new ChatMessageResponse();

        response.setMessageId(saved.getMessageId());
        response.setSenderId(user.getUserId());
        response.setSenderName(user.getUsername());
        response.setContent(saved.getContent());
        response.setCreatedAt(saved.getCreatedAt());

        messagingTemplate.convertAndSend(
                "/topic/group/" + request.getGroupId(),
                response
        );
    }

    @GetMapping("/{groupId}")
    public ResponseEntity<List<MessageResponse>> getMessages(
            @PathVariable Long groupId,
            @AuthenticationPrincipal UserDetails userDetails
    ) {
        String username = userDetails.getUsername();

        UserEntity user = userRepository.findByUsername(username)
                .orElseThrow(() -> new RuntimeException("User not found"));

        List<MessageResponse> messages =
                messageService.getMessages(user.getUserId(), groupId);

        return ResponseEntity.ok(messages);
    }
}
