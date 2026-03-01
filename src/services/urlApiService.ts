import axios, { AxiosResponse } from "axios";

import { ShortenedUrl } from "@/types/ShortenedUrl";
import { ShortenUrlRequest } from "@/types/ShortenUrlRequest";
import { ShortenUrlResponse } from "@/types/ShortenUrlResponse";
import { ApiError } from "@/types/ApiError";

const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:8080";

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

// Add response interceptor for error handling
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    const apiError: ApiError = {
      message:
        error.response?.data?.message ||
        error.message ||
        "An unexpected error occurred",
      status: error.response?.status || 500,
    };
    throw apiError;
  },
);

export const urlApiService = {
  
  async shortenUrl(request: ShortenUrlRequest): Promise<ShortenUrlResponse> {

     console.log("apiClient.defaults.baseURL: ", apiClient.defaults.baseURL);
    console.log("NODE_ENV: ", process.env.NODE_ENV);

    const response: AxiosResponse<ShortenUrlResponse> = await apiClient.post(
      "/shorten",
      request,
    );
    return response.data;
  },

  async getAllUrls(): Promise<ShortenedUrl[]> {
    console.log("apiClient.defaults.baseURL: ", apiClient.defaults.baseURL);
    console.log("NODE_ENV: ", process.env.NODE_ENV);

    const response: AxiosResponse<ShortenedUrl[]> =
      await apiClient.get("/urls");
    return response.data;
  },

  async deleteUrl(alias: string): Promise<void> {
    await apiClient.delete(`/${alias}`);
  },
};
