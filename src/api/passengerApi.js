import { create } from "zustand";
import api from "@/api/config/client";

// API functions
const passengerApi = {
  getPassengers: async () => {
    const response = await api.get("/passengers");
    return response.data;
  },

  registerPassenger: async (passengerData) => {
    const response = await api.post("/passenger/register", passengerData);

    return response;
  },

  updatePassenger: async (id, passengerData) => {
    const response = await api.put(`/passenger/${id}`, passengerData);

    return response;
  },

  deletePassenger: async (id) => {
    const response = await api.delete(`/passenger/${id}`);
    return response;
  },
};

// Zustand store
const usePassengerStore = create((set) => ({
  passengers: [],
  isLoading: false,
  error: null,

  fetchPassengers: async () => {
    set({ isLoading: true, error: null });

    try {
      const response = await passengerApi.getPassengers();

      set({
        passengers: response.passengers ?? response,
        isLoading: false,
      });

      return response;
    } catch (error) {
      set({
        error: error.response?.data?.message || error.message,
        isLoading: false,
      });

      throw error;
    }
  },

  registerPassenger: async (passengerData) => {
    set({ isLoading: true, error: null });

    try {
      const response = await passengerApi.registerPassenger(passengerData);

      set({ isLoading: false });

      return response;
    } catch (error) {
      set({
        error: error.response?.message || error.message,
        isLoading: false,
      });

      throw error;
    }
  },

  updatePassenger: async (id, passengerData) => {
    set({ isLoading: true, error: null });

    try {
      const response = await passengerApi.updatePassenger(id, passengerData);

      set({ isLoading: false });

      return response;
    } catch (error) {
      set({
        error: error.response?.message || error.message,
        isLoading: false,
      });

      throw error;
    }
  },

  deletePassenger: async (id) => {
    set({ isLoading: true, error: null });

    try {
      const response = await passengerApi.deletePassenger(id);

      set((state) => ({
        passengers: state.passengers.filter((passenger) => passenger.id !== id),
        isLoading: false,
      }));

      return response;
    } catch (error) {
      set({
        error: error.response?.message || error.message,
        isLoading: false,
      });

      throw error;
    }
  },

  clearPassengerError: () => set({ error: null }),
}));

export default usePassengerStore;
