import apiClient from "../../config/client";

export const passengerApi = {
  getPassengers: async () => {
    const res = await apiClient.get("/passengers");
    return res.passengers;
  },
};
