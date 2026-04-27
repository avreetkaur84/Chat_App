package com.example.chatapp.dto;

import lombok.Builder;
import lombok.Data;

@Data
@Builder
public class GroupResponse {
    private Long groupId;
    private String groupType;
}