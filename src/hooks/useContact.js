import { useMutation, useQuery } from "@tanstack/react-query";
import { contactService } from "../services/contactService";
import { useLang } from "../lib/language";
import { queryKeys } from "./queryKeys";

const staleTime = 1000 * 60 * 10;

export const useCallUs = (options = {}) => {
  const lang = useLang();

  return useQuery({
    queryKey: queryKeys.contact.callUs(lang),
    queryFn: contactService.getCallUs,
    staleTime,
    ...options,
  });
};

export const useSocialLinks = (options = {}) => {
  const lang = useLang();

  return useQuery({
    queryKey: queryKeys.contact.socialLinks(lang),
    queryFn: contactService.getSocialLinks,
    staleTime,
    ...options,
  });
};

export const useServiceRequestWhy = (options = {}) => {
  const lang = useLang();

  return useQuery({
    queryKey: queryKeys.contact.serviceRequestWhy(lang),
    queryFn: contactService.getServiceRequestWhy,
    staleTime,
    ...options,
  });
};

export const useServiceRequestCities = (options = {}) => {
  const lang = useLang();

  return useQuery({
    queryKey: queryKeys.contact.serviceRequestCities(lang),
    queryFn: contactService.getServiceRequestCities,
    staleTime,
    ...options,
  });
};

export const useSendServiceRequest = (options = {}) => {
  return useMutation({
    mutationFn: contactService.sendServiceRequest,
    ...options,
  });
};
