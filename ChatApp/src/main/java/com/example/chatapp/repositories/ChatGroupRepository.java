package com.example.chatapp.repositories;

import com.example.chatapp.entity.ChatGroup;
import com.example.chatapp.Enum.GroupType;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

import java.util.Optional;

public interface ChatGroupRepository extends JpaRepository<ChatGroup, Long> {

    // Find existing 1:1 group between two users
    @Query("""
        SELECT g FROM ChatGroup g
        JOIN ChatGroupMember m1 ON g.groupId = m1.group.groupId
        JOIN ChatGroupMember m2 ON g.groupId = m2.group.groupId
        WHERE g.groupType = :groupType
        AND m1.user.userId = :user1
        AND m2.user.userId = :user2
    """)
    Optional<ChatGroup> findDirectGroupBetweenUsers(Long user1, Long user2, GroupType groupType);
}