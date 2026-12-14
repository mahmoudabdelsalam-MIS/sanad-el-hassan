import { axiosInstance } from "./axiosInstance";

export const blogService = {
  getAllBlogs: async () => {
    const response = await axiosInstance.get("/getAllBlogs");
    return response.data;
  },

  getBlogById: async (blogId) => {
    const response = await axiosInstance.get(`/getBlog/${blogId}`);
    return response.data;
  },
};

export default blogService;
