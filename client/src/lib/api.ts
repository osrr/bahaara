import config from "@/config/config";
import axios from "axios";

axios.defaults.withCredentials = true;
axios.defaults.baseURL = config.api_url + "/api/v1";
// axios.defaults.baseURL = config.ngrok_url;

export const api = {
  get: <T>(url: string, params?: object) =>
    axios.get<T>(url, { params }).then((r) => r.data),
  post: <T>(url: string, data?: object) =>
    axios.post<T>(url, data).then((r) => r.data),
  put: <T>(url: string, data?: object) =>
    axios.put<T>(url, data).then((r) => r.data),
  delete: <T>(url: string) => axios.delete<T>(url).then((r) => r.data),
};
