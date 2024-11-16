import axios from 'axios';

const client = axios.create({
    baseURL: 'http://localhost:8080/api/v1'
});

export const getAlerts = async (id) => {
    try {
        const response = await client.get(`/spaceship/${id}/alerts/`);
        return response.data;
    } catch (error) {
        console.error(error);
    }
}

