import apiClient from "./api";


export const getAllMessages = async (id) => {
    try {
        const response = await apiClient.get(`/messages/${id}/messages`);
        return response.data;
    } catch (error) {
        console.error("Error fetching messages:", error);
        return [];
    }
}