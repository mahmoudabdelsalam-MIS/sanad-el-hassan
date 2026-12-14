import { axiosInstance } from "./axiosInstance";

export const aboutService = {
  getAboutUs: async () => {
    const response = await axiosInstance.get("/getAboutUs");
    return response.data;
  },

  getWhySanad: async () => {
    const response = await axiosInstance.get("/getWhySanad");
    return response.data;
  },

  getAboutPage: async () => {
    const response = await axiosInstance.get("/getAboutPage");
    return response.data;
  },
};

export default aboutService;
