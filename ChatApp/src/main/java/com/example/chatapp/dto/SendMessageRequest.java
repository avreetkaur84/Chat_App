package com.example.chatapp.dto;

import com.example.chatapp.Enum.MessageType;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;
import lombok.Data;
import lombok.Getter;
import lombok.RequiredArgsConstructor;
import lombok.Setter;

@Data
@Getter
@Setter
@RequiredArgsConstructor
public class SendMessageRequest {

    @NotNull(message = "Group ID is required")
    private Long userId;

    @NotNull(message = "Group ID is required")
    private Long groupId;

    @NotBlank(message = "Message content cannot be empty")
    @Size(max = 5000, message = "Message content too long")
    private String content;

    @NotNull(message = "Message type is required")
    private MessageType messageType;
}
