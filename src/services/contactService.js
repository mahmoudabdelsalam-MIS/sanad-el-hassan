import { axiosInstance } from "./axiosInstance";

const maxAttachments = 5;

export function buildServiceRequestFormData(payload) {
  if (payload instanceof FormData) {
    return payload;
  }

  const formData = new FormData();

  formData.append("name", payload.name ?? "");
  formData.append("number", payload.number ?? "");
  formData.append("serviceType", payload.serviceType ?? "other");
  formData.append("nb", payload.nb ?? "");

  if (payload.email) {
    formData.append("email", payload.email);
  }
  if (payload.applicant_type) {
    formData.append("applicant_type", payload.applicant_type);
  }
  if (payload.city) {
    formData.append("city", payload.city);
  }

  const files = Array.from(payload.attachments || []).slice(0, maxAttachments);
  files.forEach((file) => {
    formData.append("attachment[]", file);
  });

  return formData;
}

export const contactService = {
  getCallUs: async () => {
    const response = await axiosInstance.get("/getCallUs");
    return response.data;
  },

  getSocialLinks: async () => {
    const response = await axiosInstance.get("/getSocialLink");
    return response.data;
  },

  getServiceRequestWhy: async () => {
    const response = await axiosInstance.get("/getServiceRequestWhy");
    return response.data;
  },

  getServiceRequestCities: async () => {
    const response = await axiosInstance.get("/getServiceRequestCities");
    return response.data;
  },

  sendServiceRequest: async (payload) => {
    const formData = buildServiceRequestFormData(payload);
    const response = await axiosInstance.post("/sendServiceRequest", formData);
    return response.data;
  },
};

export default contactService;
