import { axiosInstance } from "./axiosInstance";

export const homeService = {
  getHomePage: async () => {
    const response = await axiosInstance.get("/getHomePage");
    return response.data;
  },

  getBanner: async () => {
    const response = await axiosInstance.get("/getBanner");
    return response.data;
  },

  getHighlights: async () => {
    const response = await axiosInstance.get("/getHighlights");
    return response.data;
  },

  getAchievements: async () => {
    const response = await axiosInstance.get("/getAchievements");
    return response.data;
  },
};

export default homeService;
