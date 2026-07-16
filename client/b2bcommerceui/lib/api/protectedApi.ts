"use client";

import { useAuth } from "@/app/context/AuthContext";
import { baseRequest } from "./baseRequest";
import { ApiError } from "./ApiError";
import { ApiResponse } from "@/app/type";

export const useProtectedApi = () => {
  const { accessToken, setAccessToken } = useAuth();

  const _request = async <T>(
    method: "GET" | "POST" | "PUT" | "DELETE",
    url: string,
    data?: any
  ): Promise<ApiResponse<T>> => {

    if (!accessToken) {
      return {
        data: null,
        status: 401,
        error: true,
        message: "Unauthorized",
      };
    }

    const makeRequest = (token: string) =>
      baseRequest<T>(method, url, data, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

    let response = await makeRequest(accessToken);

    if (response.status === 401) {

      const refreshResponse = await baseRequest<{ access_token: string }>(
        "POST",
        "/auth/refresh"
      );

      if (refreshResponse.error || !refreshResponse.data) {
        setAccessToken(null);
        localStorage.removeItem("accessToken");
        window.location.href = "/signin";

        return {
          data: null,
          status: 401,
          error: true,
          message: "Session expired. Please login again.",
        };
      }

      const newToken = refreshResponse.data.access_token;
      setAccessToken(newToken);

      response = await makeRequest(newToken);
    }

    return response;
  };

  return {
    protectedGet: <T>(url: string) => _request<T>("GET", url),
    protectedPost: <T>(url: string, data?: any) =>
      _request<T>("POST", url, data),
    protectedPut: <T>(url: string, data?: any) =>
      _request<T>("PUT", url, data),
    protectedDelete: <T>(url: string) =>
      _request<T>("DELETE", url),
  };
};