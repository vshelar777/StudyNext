import { ApiResponse } from "@/app/type";
import axios, { AxiosError } from "axios";

const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL,
  withCredentials: true,
  timeout: 10000,
});

export async function baseRequest<T>(
  method: "GET" | "POST" | "PUT" | "DELETE",
  url: string,
  data?: any,
  config?: any
): Promise<ApiResponse<T>> {
  try {
    const response = await api.request<T>({
      method,
      url,
      data,
      ...config,
    });

    return {
      data: response.data,
      status: response.status,
      error: false,
      message: "Success",
    };
  } catch (err) {
    const error = err as AxiosError<any>;

    console.log("API Error:", {
      url,
      status: error.response?.status,
      message: error.response?.data?.message,
    });

    return {
      data: null,
      status: error.response?.status || 500,
      error: true,
      message:
        error.response?.data?.message ||
        error.message ||
        "Something went wrong",
    };
  }
}