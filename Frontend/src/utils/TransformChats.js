const getInitials = (name) => {
  if (!name) return "NA";
  return name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);
};

const getAvatarColor = (id) => {
  const colors = [
    "from-violet-400 to-violet-600",
    "from-emerald-400 to-emerald-600",
    "from-orange-400 to-orange-600",
    "from-rose-400 to-rose-600",
    "from-sky-400 to-sky-600",
    "from-amber-400 to-amber-600",
  ];
  return colors[id % colors.length];
};

const formatTime = (dateString) => {
  if (!dateString) return "";
  const date = new Date(dateString);
  return date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
};

export const transformChats = (backendChats) => {
  return backendChats.map((chat) => ({
    id: chat.groupId,
    type: chat.type.toLowerCase(),
    name: chat.name,
    lastMessage: chat.lastMessage || "No messages yet",
    time: formatTime(chat.lastMessageTime),
    unread: chat.unreadCount || 0,
    online: false, // you can add real presence later
    avatar: getInitials(chat.name),
    avatarColor: getAvatarColor(chat.groupId),
  }));
};