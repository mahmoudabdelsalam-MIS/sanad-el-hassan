import { axiosInstance } from "./axiosInstance";

export const servicesService = {
  getServiceGroups: async () => {
    const response = await axiosInstance.get("/getServiceGroups");
    return response.data;
  },

  getConsultBanner: async () => {
    const response = await axiosInstance.get("/getConsultBanner");
    return response.data;
  },

  getAllServices: async () => {
    const response = await axiosInstance.get("/getAllServices");
    return response.data;
  },

  getServiceDetails: async (serviceId) => {
    const response = await axiosInstance.get(`/getServiceDetails/${serviceId}`);
    return response.data;
  },
};

export default servicesService;
