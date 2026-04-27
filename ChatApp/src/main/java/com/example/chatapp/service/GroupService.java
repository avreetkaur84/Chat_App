package com.example.chatapp.service;

import com.example.chatapp.Enum.GroupType;
import com.example.chatapp.Enum.MemberRole;
import com.example.chatapp.dto.ChatListResponse;
import com.example.chatapp.dto.ContactResponse;
import com.example.chatapp.dto.CreateDirectGroupResponse;
import com.example.chatapp.dto.GroupResponse;
import com.example.chatapp.entity.ChatGroup;
import com.example.chatapp.entity.ChatGroupMember;
import com.example.chatapp.entity.UserEntity;
import com.example.chatapp.repositories.ChatGroupMemberRepository;
import com.example.chatapp.repositories.ChatGroupRepository;
import com.example.chatapp.repositories.UserRepository;
import jakarta.transaction.Transactional;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
@RequiredArgsConstructor
public class GroupService {

    private final ChatGroupRepository groupRepository;
    private final ChatGroupMemberRepository memberRepository;
    private final UserRepository userRepository;

    @Transactional
    public CreateDirectGroupResponse createOrGetDirectGroup(Long userId, Long targetUserId) {

        if (userId.equals(targetUserId)) {
            throw new RuntimeException("Cannot create chat with yourself");
        }

        // 1. Check if already exists
        Optional<ChatGroup> existingGroup =
                groupRepository.findDirectGroupBetweenUsers(userId, targetUserId, GroupType.DIRECT);

        // 2. Fetch users
        UserEntity user1 = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found"));

        UserEntity user2 = userRepository.findById(targetUserId)
                .orElseThrow(() -> new RuntimeException("Target user not found"));


        if (existingGroup.isPresent()) {
            ChatGroup group = existingGroup.get();

            return CreateDirectGroupResponse.builder()
                    .groupId(group.getGroupId())
                    .groupName(group.getGroupName())
                    .alreadyExists(true)
                    .displayName(user2.getUsername())
                    .user1Id(userId)
                    .user2Id(targetUserId)
                    .build();
        }

        // 3. Create new group
        ChatGroup group = ChatGroup.builder()
                .groupName("DIRECT_" + userId + "_" + targetUserId)
                .groupType(GroupType.DIRECT)
                .build();

        String displayName = user2.getUsername();

        groupRepository.save(group);

        // 4. Add members
        memberRepository.save(ChatGroupMember.builder()
                .group(group)
                .user(user1)
                .role(MemberRole.MEMBER)
                .build());

        memberRepository.save(ChatGroupMember.builder()
                .group(group)
                .user(user2)
                .role(MemberRole.MEMBER)
                .build());

        return CreateDirectGroupResponse.builder()
                .groupId(group.getGroupId())
                .groupName(group.getGroupName())
                .alreadyExists(false)
                .displayName(user2.getUsername())
                .user1Id(userId)
                .user2Id(targetUserId)
                .build();
    }

//    @Transactional()
//    public List<ChatListResponse> getUserChats(Long userId) {
//
//        List<ChatGroup> groups = memberRepository.findGroupsByUserId(userId);
//
//        return groups.stream().map(group -> {
//
//            // Temporary placeholders (you'll improve later)
//            String name = group.getGroupName();
//
//            return ChatListResponse.builder()
//                    .groupId(group.getGroupId())
//                    .type(group.getGroupType().name())
//                    .name(name)
//                    .lastMessage("No messages yet") // TODO later
//                    .lastMessageTime(group.getCreatedAt())
//                    .unreadCount(0) // TODO later
//                    .build();
//
//        }).toList();
//    }

    @Transactional
    public List<ChatListResponse> getUserChats(Long userId) {

        List<ChatGroup> groups = memberRepository.findGroupsByUserId(userId);

        return groups.stream().map(group -> {

            String name;

            if (group.getGroupType() == GroupType.DIRECT) {

                List<ChatGroupMember> members =
                        memberRepository.findByGroup_GroupId(group.getGroupId());

                UserEntity otherUser = members.stream()
                        .map(ChatGroupMember::getUser)
                        .filter(user -> !user.getUserId().equals(userId))
                        .findFirst()
                        .orElseThrow(() -> new RuntimeException("Other user not found"));

                name = otherUser.getUsername();

            } else {
                name = group.getGroupName();
            }

            return ChatListResponse.builder()
                    .groupId(group.getGroupId())
                    .type(group.getGroupType().name())
                    .name(name)
                    .lastMessage("No messages yet")
                    .lastMessageTime(group.getCreatedAt())
                    .unreadCount(0)
                    .build();

        }).toList();
    }

    public List<ContactResponse> getAllContacts(Long currentUserId) {

        List<UserEntity> users = userRepository.findAll();

        return users.stream()
                .filter(user -> !user.getUserId().equals(currentUserId)) // exclude self
                .map(user -> ContactResponse.builder()
                        .userId(user.getUserId())
                        .username(user.getUsername())
                        .profileUrl(user.getProfileUrl())
                        .build()
                )
                .toList();
    }
}