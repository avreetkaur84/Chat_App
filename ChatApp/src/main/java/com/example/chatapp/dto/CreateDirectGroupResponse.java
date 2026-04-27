package com.example.chatapp.dto;

import lombok.*;

@Getter
@Setter
@Builder
@AllArgsConstructor
@NoArgsConstructor
public class CreateDirectGroupResponse {

    private Long groupId;
    private String groupName;
    private String displayName;
    private boolean alreadyExists;

    private Long user1Id;
    private Long user2Id;
}