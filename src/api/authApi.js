import apiClient from "./config/client";

export const authApi = {
  login: async (credentials) => {
    const res = await apiClient.post("/auth/signIn", credentials);

    localStorage.setItem("token", res.accessToken);

    return res;
  },
  logout: async () => {
    localStorage.removeItem("auth_token");
  },
};
