# Core Responsibilities of Group Service

1. Create or fetch conversations
2. Manage group members
3. Provide conversation list for a user

---

# 1. Create / Get Direct Chat (1:1)

## Endpoint

```http
POST /api/groups/direct
```

## Request

```json
{
  "targetUserId": 2
}
```

## Response

```json
{
  "groupId": 123,
  "groupType": "DIRECT"
}
```

## Logic

* Check if a DIRECT group exists between current user and target user
* If yes → return existing group
* If no:

  * create new group
  * insert both users into `chat_group_members`
* return groupId

---

# 2. Create Group Chat (multi-user)

## Endpoint

```http
POST /api/groups
```

## Request

```json
{
  "groupName": "Project Team",
  "memberIds": [2, 3, 4]
}
```

## Response

```json
{
  "groupId": 456
}
```

## Logic

* Create group with type = GROUP
* Add creator + all members
* Assign roles (creator = ADMIN)

---

# 3. Get User Conversations

## Endpoint

```http
GET /api/groups
```

## Response

```json
[
  {
    "groupId": 123,
    "groupName": "John",
    "groupType": "DIRECT",
    "lastMessage": "Hey",
    "lastMessageTime": "2026-04-19T10:30:00",
    "unreadCount": 2
  }
]
```

## Logic

* Fetch all groups where user is a member
* Join with latest message
* Compute unread count

---

# 4. Get Group Details

## Endpoint

```http
GET /api/groups/{groupId}
```

## Response

```json
{
  "groupId": 123,
  "groupName": "Project Team",
  "members": [
    { "userId": 1, "username": "A" },
    { "userId": 2, "username": "B" }
  ]
}
```

## Logic

* Validate user is part of group
* Return metadata + members

---

# 5. Add Member (Group only)

## Endpoint

```http
POST /api/groups/{groupId}/members
```

## Request

```json
{
  "userId": 5
}
```

## Logic

* Validate requester is admin
* Add user to group

---

# 6. Remove Member

## Endpoint

```http
DELETE /api/groups/{groupId}/members/{userId}
```

## Logic

* Validate permissions
* Remove user

---

# 7. Leave Group

## Endpoint

```http
POST /api/groups/{groupId}/leave
```

## Logic

* Remove current user from group

---

# Minimal Version (what you actually need right now)

To unblock messaging, you only need:

1. `POST /api/groups/direct`
2. `GET /api/groups`

Everything else can come later.

---

# Service Layer Structure

```java
createOrGetDirectGroup(userId, targetUserId)
createGroup(userId, groupName, memberIds)
getUserGroups(userId)
getGroupDetails(userId, groupId)
addMember(groupId, userId)
removeMember(groupId, userId)
leaveGroup(userId, groupId)
```

---

# Critical Rule

Group service:

* creates and manages relationships

Message service:

* operates inside those relationships

Do not mix them.

---

# One design detail you must get right

For DIRECT chats:

* Always enforce uniqueness between two users
* Otherwise you will create duplicate conversations

This is not optional.

---

# What you should implement next

Start with:

1. `createOrGetDirectGroup`
2. test it
3. plug it into your message flow

Once that works, your system becomes usable.

---