import { baseRequest } from "./baseRequest";

export const publicApi = {
  get: <T>(url: string) =>
    baseRequest<T>("GET", url),

  post: <T>(url: string, data: any) =>
    baseRequest<T>("POST", url, data),

  put: <T>(url: string, data: any) =>
    baseRequest<T>("PUT", url, data),

  delete: <T>(url: string) =>
    baseRequest<T>("DELETE", url),
};