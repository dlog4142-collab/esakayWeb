import passengerApi from "@/api/sidebars/passengerApi";
import { create } from "zustand";

// Zustand store
const usePassengerStore = create((set, get) => ({
  passengers: [],
  isLoading: false,
  error: null,

  fetchPassengers: async () => {
    set({ isLoading: true, error: null });

    try {
      const response = await passengerApi.getPassengers();

      set({
        passengers: response.data.passengers ?? response,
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

      // await get().fetchPassengers();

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

      console.log("DEBUGPRINT[36]: passengerStore.js:57: response=", response);

      // await get().fetchPassengers();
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

  updatePassengerStatus: async (id, passengerData) => {
    set({ isLoading: true, error: null });

    try {
      const response = await passengerApi.updatePassengerStatus(
        id,
        passengerData,
      );

      set((state) => ({
        passengers: state.passengers.map((passenger) =>
          passenger.id === id
            ? { ...passenger, status: passengerData.status }
            : passenger,
        ),
        isLoading: false,
      }));

      //await get().fetchPassengers();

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

      // await get().fetchPassengers();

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
