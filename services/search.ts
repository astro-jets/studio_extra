// services/search.tsx
"use server";
import axios from "axios";

const axiosInstance2 = axios.create({
  baseURL: "http://localhost:5000", // ✅ Fix typo: "hhttp"
});

export const searchTrack = async (q: string) => {
  const response = await axiosInstance2.post(`/search`, {
    query: q,
  });
  return response.data;
};
