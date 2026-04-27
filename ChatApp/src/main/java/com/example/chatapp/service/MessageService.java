package com.example.chatapp.service;

import com.example.chatapp.Enum.DeliveryStatus;
import com.example.chatapp.Enum.MessageType;
import com.example.chatapp.dto.MessageResponse;
import com.example.chatapp.dto.SendMessageRequest;
import com.example.chatapp.entity.*;
import com.example.chatapp.repositories.*;
import jakarta.transaction.Transactional;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class MessageService {

    private final ChatGroupRepository groupRepository;
    private final ChatMessageRepository messageRepository;
    private final ChatGroupMemberRepository memberRepository;
    private final MessageDeliveryStatusRepository deliveryRepository;
    private final UserRepository userRepository;


    @Transactional
    public ChatMessage sendMessage(Long userId, Long groupId, String content, MessageType type) {
        System.out.println("UserId: " + userId);
        System.out.println("GroupId: " + groupId);

        // 1. Validate group
        ChatGroup group = groupRepository.findById(groupId)
                .orElseThrow(() -> new RuntimeException("Group not found"));

        // 2. Validate user is member
        boolean isMember = memberRepository.existsByGroup_GroupIdAndUser_UserId(groupId, userId);
        System.out.println("Is Member: " + isMember);
        if (!isMember) {
            throw new RuntimeException("User not part of group");
        }

        // 3. Generate sequence_id (TEMPORARY VERSION)
        Long lastSequence = messageRepository.findMaxSequenceId(groupId);
        Long nextSequence = (lastSequence == null) ? 1 : lastSequence + 1;

        // 4. Create message
        ChatMessage message = ChatMessage.builder()
                .group(group)
                .sender(UserEntity.builder().userId(userId).build()) // lightweight reference
                .sequenceId(nextSequence)
                .content(content)
                .messageType(type)
                .build();

        messageRepository.save(message);

        return message;

        // WebSocket broadcast
//        messagingTemplate.convertAndSend(
//                "/topic/group/" + groupId,
//                message
//        );

        // 5. Fetch group members
//        List<ChatGroupMember> members = memberRepository.findByGroup_GroupId(groupId);

        // 6. Create delivery entries
//        List<MessageDeliveryStatus> deliveryStatuses = members.stream()
//                .filter(member -> !member.getUser().getUserId().equals(userId))
//                .map(member -> MessageDeliveryStatus.builder()
//                        .message(message)
//                        .user(member.getUser())
//                        .status(DeliveryStatus.SENT)
//                        .build())
//                .toList();
//
//        deliveryRepository.saveAll(deliveryStatuses);
    }

    @Transactional()
    public List<MessageResponse> getMessages(Long userId, Long groupId) {

        // 1. Validate group exists
        ChatGroup group = groupRepository.findById(groupId)
                .orElseThrow(() -> new RuntimeException("Group not found"));

        // 2. Validate membership
        boolean isMember = memberRepository
                .existsByGroup_GroupIdAndUser_UserId(groupId, userId);

        if (!isMember) {
            throw new RuntimeException("User not part of group");
        }

        // 3. Fetch messages
        return messageRepository.findMessagesByGroupId(groupId)
                .stream()
                .map(m -> MessageResponse.builder()
                        .id(m.getMessageId())
                        .senderId(m.getSender().getUserId())
                        .senderName(m.getSender().getUsername())
                        .content(m.getContent())
                        .messageType(m.getMessageType().name())
                        .sequenceId(m.getSequenceId())
                        .createdAt(m.getCreatedAt())
                        .build()
                )
                .toList();
    }

}