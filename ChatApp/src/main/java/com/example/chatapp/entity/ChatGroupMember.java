package com.example.chatapp.entity;

import com.example.chatapp.Enum.MemberRole;
import jakarta.persistence.*;
import lombok.*;
import java.time.LocalDateTime;

@Entity
@Table(
        name = "chat_group_members",
        uniqueConstraints = {
                @UniqueConstraint(name = "uk_group_user", columnNames = {"group_id", "user_id"})
        },
        indexes = {
                @Index(name = "idx_cgm_user", columnList = "user_id"),
                @Index(name = "idx_cgm_group", columnList = "group_id")
        }
)
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
@ToString(exclude = {"group", "user"})
public class ChatGroupMember {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "member_id")
    private Long memberId;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "group_id", nullable = false)
    private ChatGroup group;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "user_id", nullable = false)
    private UserEntity user;

    @Enumerated(EnumType.STRING)
    @Column(name = "role", nullable = false)
    private MemberRole role;

    // Optional: You can keep these as IDs for performance
    @Column(name = "last_read_message_id")
    private Long lastReadMessageId;

    @Column(name = "last_delivered_message_id")
    private Long lastDeliveredMessageId;

    @Builder.Default
    @Column(name = "joined_at", nullable = false, updatable = false)
    private LocalDateTime joinedAt = LocalDateTime.now();
}
