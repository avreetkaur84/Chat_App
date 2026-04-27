package com.example.chatapp.repositories;

import com.example.chatapp.entity.ChatGroup;
import com.example.chatapp.entity.ChatGroupMember;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface ChatGroupMemberRepository extends JpaRepository<ChatGroupMember, Long> {

    // Check if user is part of a group
    boolean existsByGroup_GroupIdAndUser_UserId(Long groupId, Long userId);

    // Get all members of a group
    List<ChatGroupMember> findByGroup_GroupId(Long groupId);

    @Query("""
        SELECT m.group FROM ChatGroupMember m
        WHERE m.user.userId = :userId
    """)
    List<ChatGroup> findGroupsByUserId(Long userId);

    // Get specific membership (useful for role, read tracking, etc.)
//    Optional<ChatGroupMember> findByGroup_GroupIdAndUser_UserId(Long groupId, Long userId);

    // Get all groups a user is part of (used in "Get User Chats")
//    List<ChatGroupMember> findByUser_UserId(Long userId);
}