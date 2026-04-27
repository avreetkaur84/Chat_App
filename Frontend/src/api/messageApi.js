import API from "./axios"; 

export const sendMessage = async ({ groupId, content, messageType }) => {
  try {
    const response = await API.post("/message/send", {
      groupId,
      content,
      messageType,
    });

    return response.data;
  } catch (error) {
    console.error("Error sending message:", error);
    throw error;
  }
};

export const getMessages = async (groupId) => {
  try {
    const response = await API.get(`/message/${groupId}`);
    return response.data;
  } catch (error) {
    console.error("Error fetching messages:", error);
    throw error;
  }
};

export const transformMessages = (messages, currentUserId) => {
  return messages.map((msg) => ({
    id: msg.id,
    sender: msg.senderId === currentUserId ? "me" : "other",
    name: msg.senderName,
    text: msg.content,
    time: new Date(msg.createdAt).toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
    }),
  }));
};

export const enhanceMessage = async ({ text, tone }) => {
  return API.post("/ai/enhance", {
    text,
    tone,
  });
};