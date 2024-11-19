import axios from 'axios';

const client = axios.create({
    baseURL: 'http://localhost:8080/api/v1'
});

export const getVitalSigns = async (id) => {
    try {
        const response = await client.get(`/astronaut/vitalSigns/${id}`);
        return response.data;
    } catch (error) {
        console.error(error);
    }
}

export const postVitalSigns = async (id) => {
    try {
        const response = await client.post(`/astronaut/vitalSigns/${id}`);
        return response.data;
    } catch (error) {
        console.error(error);
    }
}

