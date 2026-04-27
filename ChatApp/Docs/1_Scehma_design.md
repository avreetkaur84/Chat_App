1. User
    - user_id (PK)
    - username (unique)
    - email (unique)
    - password
    - last_active
    - profile_url
    - created_at
    - updated_at

2. Chat_Message
    - message_id
    - group_id
    - sender_id
    - sequence_id (BIGINT)
    - content
    - message_type    ['text', 'image', 'video', 'file', 'system']
    - is_edited
    - created_at
    INDEX(group_id, sequence_id)
    INDEX(sender_id)

3. Chat_Group
    - group_id
    - group_name
    - group_type (enum) (1:1 or many)
    - group_description
    - created_at
    - updated_at

4. Chat_Group_Members
    - member_id
    - group_id
    - user_id
    - role (enum)
    - last_read_message_id
    - last_delivered_message_id
    - joined_at
    UNIQUE(group_id, user_id)
    INDEX(user_id)
    INDEX(group_id)

5. Message_Delivery_Status
    - message_delivery_id
    - message_id
    - user_id
    - status (enum: 'sent', 'delivered', 'read')
    - delievered_at
    - seen_at
    UNIQUE(message_id, user_id)

6. Message_Attachment
   - message_attachment_id
   - message_id
   - file_name
   - file_url
   - file_size
   - mime_type
   - created_at

7. Message_Reaction
   - message_reaction_id
   - message_id
   - user_id   (who reacted)
   - reaction_type
   - created_at
     UNIQUE(message_id, user_id)
     INDEX(message_id)

<!-- Notifications yet to make correct, I will do this later -->
8. Notifications