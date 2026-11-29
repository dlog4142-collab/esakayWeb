import apiClient from "./config/client";

const fetcher = async (url) => {
  const response = await apiClient.get(url);
  return response.data;
};

export default fetcher;
