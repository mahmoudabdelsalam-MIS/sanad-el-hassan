import { useQuery } from "@tanstack/react-query";
import { homeService } from "../services/homeService";
import { useLang } from "../lib/language";
import { queryKeys } from "./queryKeys";

const staleTime = 1000 * 60 * 5;

export const useHomePage = (options = {}) => {
  const lang = useLang();

  return useQuery({
    queryKey: queryKeys.home.page(lang),
    queryFn: homeService.getHomePage,
    staleTime,
    ...options,
  });
};

export const useBanner = (options = {}) => {
  const lang = useLang();

  return useQuery({
    queryKey: queryKeys.home.banner(lang),
    queryFn: homeService.getBanner,
    staleTime,
    ...options,
  });
};

export const useHighlights = (options = {}) => {
  const lang = useLang();

  return useQuery({
    queryKey: queryKeys.home.highlights(lang),
    queryFn: homeService.getHighlights,
    staleTime,
    ...options,
  });
};

export const useAchievements = (options = {}) => {
  const lang = useLang();

  return useQuery({
    queryKey: queryKeys.home.achievements(lang),
    queryFn: homeService.getAchievements,
    staleTime,
    ...options,
  });
};
