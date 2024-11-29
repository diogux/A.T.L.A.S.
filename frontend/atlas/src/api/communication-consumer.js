import apiClient from "./api";


export const getAllMessages = async () => {
    try {
        const response = await apiClient.get(`/messages/messages`);
        return response.data;
    } catch (error) {
        console.error("Error fetching messages:", error);
        return [];
    }
}