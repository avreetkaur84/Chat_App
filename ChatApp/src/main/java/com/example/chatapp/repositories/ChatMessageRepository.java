package com.example.chatapp.repositories;

import com.example.chatapp.entity.ChatMessage;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

import java.util.List;

public interface ChatMessageRepository extends JpaRepository<ChatMessage, Long> {

    @Query("SELECT MAX(m.sequenceId) FROM ChatMessage m WHERE m.group.groupId = :groupId")
    Long findMaxSequenceId(Long groupId);

    @Query("""
        SELECT m FROM ChatMessage m
        JOIN FETCH m.sender
        WHERE m.group.groupId = :groupId
        ORDER BY m.sequenceId ASC
    """)
    List<ChatMessage> findMessagesByGroupId(Long groupId);
}
