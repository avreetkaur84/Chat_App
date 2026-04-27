import API from "./axios"; 

export const createDirectGroup = async (targetUserId) => {
  try {
    const response = await API.post("/group/direct/create", {
      targetUserId,
    });

    return response.data;
  } catch (error) {
    console.error("Error creating direct group:", error);
    throw error;
  }
};

// Get all chats for logged-in user
export const getMyChats = async () => {
  try {
    const response = await API.get("/group/my-chats");
    return response.data;
  } catch (error) {
    console.error("Error fetching chats:", error);
    throw error;
  }
};

export const getContacts = async () => {
  try {
    const response = await API.get("/group/contacts");
    return response.data.map((u) => ({
      id: u.userId,
      name: u.username,
      avatar: u.profileUrl,
    }));
  } catch (error) {
    console.error("Error fetching contacts:", error);
    throw error;
  }
};