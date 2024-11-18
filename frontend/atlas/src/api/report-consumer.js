import axios from 'axios';

const client = axios.create({
    baseURL: 'http://localhost:8080/api/v1'
});

export const getReport = async (id, startTime, endTime) => {
    try {
        const response = await client.get(`/spaceship/${id}/report/${startTime}/${endTime}`);
        return response.data;
    } catch (error) {
        console.error(error);
    }
}


