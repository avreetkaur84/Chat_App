package com.example.chatapp.controllers;

import com.example.chatapp.dto.*;
import com.example.chatapp.entity.ChatGroup;
import com.example.chatapp.entity.UserEntity;
import com.example.chatapp.repositories.UserRepository;
import com.example.chatapp.service.GroupService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/group")
@RequiredArgsConstructor
public class GroupController {

    private final GroupService groupService;

    @Autowired
    private UserRepository userRepository;

    @PostMapping("/direct/create")
    public ResponseEntity<CreateDirectGroupResponse> createOrGetDirectGroup(
            @Valid @RequestBody CreateDirectGroupRequest request,
            @AuthenticationPrincipal UserDetails userDetails
    ) {
        System.out.println("TARGET ID: " + request.getTargetUserId());

        String username = userDetails.getUsername();

        // fetch UserEntity manually
        UserEntity user = userRepository.findByUsername(username)
                .orElseThrow(() -> new RuntimeException("User not found"));

        System.out.println(user.getUserId());

        CreateDirectGroupResponse response = groupService.createOrGetDirectGroup(
                user.getUserId(),
                request.getTargetUserId()
        );

        System.out.println("Direct Group Created Successfully");

        return ResponseEntity.ok(response);
    }


    @GetMapping("/my-chats")
    public ResponseEntity<List<ChatListResponse>> getMyChats(
            @AuthenticationPrincipal UserDetails userDetails
    ) {
        String username = userDetails.getUsername();

        UserEntity user = userRepository.findByUsername(username)
                .orElseThrow(() -> new RuntimeException("User not found"));

        List<ChatListResponse> chats =
                groupService.getUserChats(user.getUserId());

        return ResponseEntity.ok(chats);
    }

    @GetMapping("/contacts")
    public ResponseEntity<List<ContactResponse>> getContacts(
            @AuthenticationPrincipal UserDetails userDetails
    ) {
        Authentication auth = SecurityContextHolder.getContext().getAuthentication();
        System.out.println("AUTH: " + auth);

        System.out.println("UserDetails: " + userDetails);

        String username = userDetails.getUsername();

        UserEntity currentUser = userRepository.findByUsername(username)
                .orElseThrow(() -> new RuntimeException("User not found"));

        List<ContactResponse> contacts =
                groupService.getAllContacts(currentUser.getUserId());

        return ResponseEntity.ok(contacts);
    }
}