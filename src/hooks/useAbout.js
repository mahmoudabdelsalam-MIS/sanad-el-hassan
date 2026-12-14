import { useQuery } from "@tanstack/react-query";
import { aboutService } from "../services/aboutService";
import { useLang } from "../lib/language";
import { queryKeys } from "./queryKeys";

const staleTime = 1000 * 60 * 5;

export const useAboutUs = (options = {}) => {
  const lang = useLang();

  return useQuery({
    queryKey: queryKeys.about.summary(lang),
    queryFn: aboutService.getAboutUs,
    staleTime,
    ...options,
  });
};

export const useWhySanad = (options = {}) => {
  const lang = useLang();

  return useQuery({
    queryKey: queryKeys.about.whySanad(lang),
    queryFn: aboutService.getWhySanad,
    staleTime,
    ...options,
  });
};

export const useAboutPage = (options = {}) => {
  const lang = useLang();

  return useQuery({
    queryKey: queryKeys.about.page(lang),
    queryFn: aboutService.getAboutPage,
    staleTime,
    ...options,
  });
};
