import api from "@/api/config/client";

const passengerApi = {
  getPassengers: async () => {
    const response = await api.get("/passengers");
    return response;
  },

  registerPassenger: async (passengerData) => {
    const response = await api.post("/passenger/register", passengerData);
    return response;
  },

  updatePassenger: async (id, passengerData) => {
    const response = await api.put(`/passenger/${id}`, passengerData);
    console.log("DEBUGPRINT[38]: passengerApi.js:15: response=", response);
    return response;
  },

  updatePassengerStatus: async (id, passengerData) => {
    const response = await api.patch(`/user/status/${id}`, passengerData);

    return response;
  },

  deletePassenger: async (id) => {
    const response = await api.delete(`/passenger/${id}`);
    return response;
  },
};

export default passengerApi;
