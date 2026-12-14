import { useQuery } from "@tanstack/react-query";
import { servicesService } from "../services/servicesService";
import { useLang } from "../lib/language";
import { queryKeys } from "./queryKeys";

const staleTime = 1000 * 60 * 5;

export const useServiceGroups = (options = {}) => {
  const lang = useLang();

  return useQuery({
    queryKey: queryKeys.services.groups(lang),
    queryFn: servicesService.getServiceGroups,
    staleTime,
    ...options,
  });
};

export const useConsultBanner = (options = {}) => {
  const lang = useLang();

  return useQuery({
    queryKey: queryKeys.services.consultBanner(lang),
    queryFn: servicesService.getConsultBanner,
    staleTime,
    ...options,
  });
};

export const useAllServices = (options = {}) => {
  const lang = useLang();

  return useQuery({
    queryKey: queryKeys.services.all(lang),
    queryFn: servicesService.getAllServices,
    staleTime,
    ...options,
  });
};

export const useServiceDetails = (serviceId, options = {}) => {
  const lang = useLang();

  return useQuery({
    queryKey: queryKeys.services.details(serviceId, lang),
    queryFn: () => servicesService.getServiceDetails(serviceId),
    enabled: Boolean(serviceId),
    staleTime,
    ...options,
  });
};
