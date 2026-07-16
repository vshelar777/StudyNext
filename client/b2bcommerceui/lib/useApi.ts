"use client";

import { useAuth } from "@/app/context/AuthContext";

export const useApi = () => {
  const { accessToken, setAccessToken } = useAuth();

  const apiFetch = async (
    endpoint: string,
    options: RequestInit = {}
  ) => {
    const makeRequest = async (token?: string) =>
      fetch(
        `${process.env.NEXT_PUBLIC_API_URL}${endpoint}`,
        {
          ...options,
          credentials: "include",
          headers: {
            "Content-Type": "application/json",
            ...(token && { Authorization: `Bearer ${token}` }),
            ...options.headers,
          },
        }
      );
    let res = await makeRequest(accessToken || undefined);

    if (res.status === 401) {
      const refreshRes = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/auth/refresh`,
        {
          method: "POST",
          credentials: "include",
        }
      );

      if (refreshRes.ok) {
        const data = await refreshRes.json();
        setAccessToken(data.access_token);
        res = await makeRequest(data.access_token);
      }
    }

    return res;
  };

  return { apiFetch };
};
