import axios from "axios";
import { getLang } from "../lib/language";

const defaultApiUrl = "https://sanad.al-hassan-stg.aksapp.com/api";

export const axiosInstance = axios.create({
  baseURL: import.meta.env.VITE_API_URL || defaultApiUrl,
  headers: {
    "Content-Type": "application/json",
    Accept: "application/json",
  },
});

axiosInstance.interceptors.request.use((config) => {
  const lang = getLang();

  // Sanad API requires the `language` header (`ar` | `en`)
  config.headers["language"] = lang;
  config.headers["Accept-Language"] = lang;

  // Let the browser set the proper multipart boundary for FormData uploads
  if (config.data instanceof FormData) {
    delete config.headers["Content-Type"];
  }

  return config;
});

export default axiosInstance;
