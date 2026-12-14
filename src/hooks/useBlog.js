import { useQuery } from "@tanstack/react-query";
import { blogService } from "../services/blogService";
import { useLang } from "../lib/language";
import { queryKeys } from "./queryKeys";

const staleTime = 1000 * 60 * 5;

export const useAllBlogs = (options = {}) => {
  const lang = useLang();

  return useQuery({
    queryKey: queryKeys.blog.all(lang),
    queryFn: blogService.getAllBlogs,
    staleTime,
    ...options,
  });
};

export const useBlogArticle = (blogId, options = {}) => {
  const lang = useLang();

  return useQuery({
    queryKey: queryKeys.blog.article(blogId, lang),
    queryFn: () => blogService.getBlogById(blogId),
    enabled: Boolean(blogId),
    staleTime,
    ...options,
  });
};
