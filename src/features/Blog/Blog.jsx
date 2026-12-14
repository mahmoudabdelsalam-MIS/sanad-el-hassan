import React, { useMemo, useState } from "react";
import { useAllBlogs } from "../../hooks/useBlog";
import { useTranslation } from "../../hooks/useTranslation";
import { resolveMediaUrl } from "../../lib/mediaUrl";
import PageHero from "../shared/hero/PageHero";
import BlogFiltersBar from "./components/BlogFiltersBar";
import BlogGrid from "./components/BlogGrid";
import BlogPagination from "./components/BlogPagination";

const ARTICLES_PER_PAGE = 6;

export default function Blog() {
  const { t } = useTranslation();
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState("newest");
  const [currentPage, setCurrentPage] = useState(1);

  const { data, isLoading } = useAllBlogs();

  const articles = useMemo(() => {
    const raw = Array.isArray(data?.blogs) ? data.blogs : [];
    return raw.map((item) => ({
      id: item.id,
      category: item.category || "",
      title: item.title || "",
      excerpt: item.excerpt || "",
      date: item.date || "",
      publishedAt: item.date || "",
      image: resolveMediaUrl(item.image),
    }));
  }, [data]);

  const handleSearchChange = (value) => {
    setSearchQuery(value);
    setCurrentPage(1);
  };

  const handleSortChange = (value) => {
    setSortBy(value);
    setCurrentPage(1);
  };

  const handleResetFilters = () => {
    setSearchQuery("");
    setSortBy("newest");
    setCurrentPage(1);
  };

  const filteredArticles = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    const matched = articles.filter((article) => {
      if (!query) return true;
      return (
        article.title.toLowerCase().includes(query) ||
        article.excerpt.toLowerCase().includes(query) ||
        article.category.toLowerCase().includes(query)
      );
    });

    return [...matched].sort((a, b) => {
      if (sortBy === "oldest") {
        return a.publishedAt.localeCompare(b.publishedAt);
      }
      return b.publishedAt.localeCompare(a.publishedAt);
    });
  }, [articles, searchQuery, sortBy]);

  const totalPages = Math.ceil(filteredArticles.length / ARTICLES_PER_PAGE);
  const safePage = Math.min(currentPage, Math.max(totalPages, 1));

  const paginatedArticles = useMemo(() => {
    const start = (safePage - 1) * ARTICLES_PER_PAGE;
    return filteredArticles.slice(start, start + ARTICLES_PER_PAGE);
  }, [filteredArticles, safePage]);

  return (
    <div className="w-full bg-brand-cream">
      {/* Reused Inner Page Hero Banner */}
      <PageHero
        eyebrow={t("blog.heroEyebrow")}
        title={t("blog.heroTitle")}
        subtitle={t("blog.heroSubtitle")}
      />

      {/* Full-Width Blog Layout */}
      <section aria-label="قائمة المقالات" className="w-full py-10 sm:py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-7">
          <BlogFiltersBar
            searchQuery={searchQuery}
            onSearchChange={handleSearchChange}
            sortBy={sortBy}
            onSortChange={handleSortChange}
          />

          {isLoading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
              {[1, 2, 3].map((item) => (
                <div
                  key={item}
                  className="rounded-2xl bg-brand-surface border border-brand-border overflow-hidden animate-pulse"
                >
                  <div className="aspect-[16/10] bg-brand-sand" />
                  <div className="p-5 space-y-3">
                    <div className="h-5 w-24 rounded bg-brand-sand" />
                    <div className="h-5 w-4/5 rounded bg-brand-sand" />
                    <div className="h-12 w-full rounded bg-brand-sand/70" />
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <BlogGrid
              articles={paginatedArticles}
              isSearching={Boolean(searchQuery.trim())}
              onResetFilters={searchQuery.trim() ? handleResetFilters : undefined}
            />
          )}

          <BlogPagination
            currentPage={safePage}
            totalPages={totalPages}
            onPageChange={setCurrentPage}
          />
        </div>
      </section>
    </div>
  );
}
