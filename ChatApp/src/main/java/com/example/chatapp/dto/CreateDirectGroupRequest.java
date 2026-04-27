package com.example.chatapp.dto;

import jakarta.validation.constraints.NotNull;
import lombok.Data;

@Data
public class CreateDirectGroupRequest {

    @NotNull(message = "Target userId is required")
    private Long targetUserId;
}