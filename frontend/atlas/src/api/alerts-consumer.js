import apiClient from "./api";


export const getAlerts = async (id) => {
    try {
        const response = await apiClient.get(`/spaceship/${id}/alerts/`);
        return response.data;
    } catch (error) {
        console.error(error);
    }
}

// export const postAlert = async (alerts) => {
//     try {
//       const response = await apiClient.post("/spaceship/1/alerts/", { alerts });
//       console.log("Alerts posted successfully:", response.data);
//     } catch (error) {
//       console.error("Error posting alerts:", error);
//     }
//   };