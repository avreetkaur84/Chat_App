package com.example.chatapp.repositories;

import com.example.chatapp.entity.MessageDeliveryStatus;
import com.example.chatapp.Enum.DeliveryStatus;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface MessageDeliveryStatusRepository extends JpaRepository<MessageDeliveryStatus, Long> {

    // Find delivery status for a specific user & message
    Optional<MessageDeliveryStatus> findByMessage_MessageIdAndUser_UserId(Long messageId, Long userId);

    // Get all delivery statuses for a message (for read receipts UI)
    List<MessageDeliveryStatus> findByMessage_MessageId(Long messageId);

    // Count unread messages for a user
    long countByUser_UserIdAndStatus(Long userId, DeliveryStatus status);

    // Bulk fetch unread messages for a user
    List<MessageDeliveryStatus> findByUser_UserIdAndStatus(Long userId, DeliveryStatus status);
}