import { useForm } from "react-hook-form";
import { useSendServiceRequest } from "./useContact";

const initialValues = {
  name: "",
  number: "",
  email: "",
  serviceType: "",
  applicant_type: "individual",
  city: "",
  nb: "",
  attachments: [],
};

export const useServiceRequestForm = (options = {}) => {
  const {
    defaultValues = {},
    includeApplicantType = true,
    onSuccess,
    onError,
  } = options;

  const form = useForm({
    defaultValues: { ...initialValues, ...defaultValues },
  });

  const mutation = useSendServiceRequest({
    onSuccess: (data) => {
      form.reset({ ...initialValues, ...defaultValues });
      onSuccess?.(data);
    },
    onError: (error) => {
      const serverErrors = error?.response?.data?.errors || {};
      Object.entries(serverErrors).forEach(([field, messages]) => {
        const message = Array.isArray(messages) ? messages[0] : messages;
        form.setError(field, { type: "server", message });
      });
      onError?.(error);
    },
  });

  const onSubmit = form.handleSubmit((values) => {
    const payload = {
      ...values,
      serviceType: values.serviceType || "other",
    };

    if (!includeApplicantType) {
      delete payload.applicant_type;
    }

    mutation.mutate(payload);
  });

  return {
    ...form,
    onSubmit,
    isPending: mutation.isPending,
    isSuccess: mutation.isSuccess,
    isError: mutation.isError,
    data: mutation.data,
    error: mutation.error,
  };
};

export default useServiceRequestForm;
