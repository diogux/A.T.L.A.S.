import apiClient from "./api";


// Interceptor para adicionar o token JWT em todas as requisições
apiClient.interceptors.request.use((config) => {
    const token = localStorage.getItem('token'); // Supondo que o token está armazenado no localStorage
    if (token) {
        config.headers.Authorization = `Bearer ${token}`; // Adiciona o token no cabeçalho
    }
    return config;
}, (error) => {
    return Promise.reject(error);
});

export const getLatestData = async (id) => {
    try {
        const response = await apiClient.get(`/spaceship/${id}/latest_sensor_data/`);
        return response.data;
    } catch (error) {
        console.error(error);
    }
}
