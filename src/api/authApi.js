import apiClient from "./config/client";
import useAuthStore from "./config/authStore";

export const authApi = {
  login: async (credentials) => {
    const res = await apiClient.post("/auth/signIn", credentials);

    useAuthStore.getState().setAuth(res.user, res.accessToken);

    return res;
  },

  logout: async () => {
    useAuthStore.getState().logout();
  },
};
