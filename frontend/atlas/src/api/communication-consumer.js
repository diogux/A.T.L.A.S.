import apiClient from "./api";


export const getMessages = async (id) => {
    try {
        const response = await apiClient.get(`/messages/${id}/messages`);
        return response.data;
    } catch (error) {
        console.error("Error fetching messages:", error);
        return [];
    }
};

export const getMessagesBySenderName = async (id, sender) => {
    try {
        const response = await apiClient.get(`/messages/messages/${id}/sender/${sender}`);
        return response.data;
    } catch (error) {
        console.error("Error fetching messages:", error);
        return [];
    }
};

export const getMessagesByMatchingSubstring = async (id, substring) => {
  try {
      const response = await apiClient.get(`/messages/messages/${id}/search`, {
          params: { substring }, // Use query parameters properly
      });
      return response.data;
  } catch (error) {
      console.error("Error fetching messages:", error);
      return [];
  }
};


export const getMessagesByMatchingSubstringAndSender = async (id, substring, sender) => {
    try {
        const response = await apiClient.get(`/messages/messages/${id}/sender/search/?sender=${sender}&substring=${substring}`);
        return response.data;
    } catch (error) {
        console.error("Error fetching messages:", error);
        return [];
    }
}

export const getLatestMessage = async (id) => {
    try {
        const response = await apiClient.get(`/messages/${id}/message/latest`);
        return response.data;
    } catch (error) {
        console.error("Error fetching latest message:", error);
        return null;
    }
}

