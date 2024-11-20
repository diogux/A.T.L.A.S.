import apiClient from "./api";


export const getAlerts = async (id) => {
    try {
        const response = await apiClient.get(`/spaceship/${id}/alerts/`);
        return response.data;
    } catch (error) {
        console.error(error);
    }
}

