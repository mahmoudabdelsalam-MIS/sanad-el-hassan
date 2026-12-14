import React, { useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowRight, CalendarDays } from "lucide-react";
import { useBlogArticle } from "../../hooks/useBlog";
import { useTranslation } from "../../hooks/useTranslation";
import { useBreadCrumb } from "../../context/breadcrumb/BreadCrumbContext";
import { sanitizeBasicHtml } from "../../lib/html";
import { resolveMediaUrl } from "../../lib/mediaUrl";
import PageHero from "../shared/hero/PageHero";
import Button from "../shared/button/Button";

export default function BlogArticle() {
  const { t } = useTranslation();
  const { id } = useParams();
  const { data, isLoading, isError } = useBlogArticle(id);
  const { setBreadcrumbs } = useBreadCrumb();

  const article = data?.blog || data?.data;
  const coverImage = resolveMediaUrl(article?.image);

  useEffect(() => {
    if (article?.title) {
      setBreadcrumbs([
        { label: t("nav.home"), to: "/" },
        { label: t("nav.blog"), to: "/blog" },
        { label: article.title },
      ]);
    }
  }, [article?.title, setBreadcrumbs, t]);

  return (
    <div className="w-full bg-brand-cream">
      <PageHero
        eyebrow={article?.category || t("blog.heroEyebrow")}
        title={article?.title || t("blog.articleTitleFallback")}
      />

      <section aria-label={article?.title || t("blog.articleTitleFallback")} className="w-full py-10 sm:py-14">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {isLoading ? (
            <div className="rounded-2xl bg-brand-surface border border-brand-border p-6 sm:p-8 space-y-5 animate-pulse">
              <div className="aspect-[16/9] rounded-xl bg-brand-sand" />
              <div className="h-6 w-2/3 rounded bg-brand-sand" />
              <div className="h-28 w-full rounded bg-brand-sand/70" />
            </div>
          ) : isError || !article ? (
            <div className="rounded-2xl bg-brand-surface border border-brand-border p-10 text-center space-y-4">
              <h2 className="text-xl font-bold text-brand-green">
                {t("blog.articleNotFoundTitle")}
              </h2>
              <p className="text-sm text-brand-muted">
                {t("blog.articleNotFoundSubtitle")}
              </p>
              <Button to="/blog" variant="primary" size="md">
                {t("blog.backToBlog")}
              </Button>
            </div>
          ) : (
            <article className="rounded-2xl bg-brand-surface border border-brand-border overflow-hidden shadow-[0_12px_32px_-16px_rgba(11,53,46,0.12)]">
              {coverImage && (
                <div className="aspect-[16/9] w-full bg-[#1D2B27] overflow-hidden">
                  <img
                    src={coverImage}
                    alt={article.title}
                    className="w-full h-full object-cover object-center"
                  />
                </div>
              )}

              <div className="p-6 sm:p-8 lg:p-10 space-y-6">
                <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-brand-border">
                  {article.category && (
                    <span className="inline-block px-3.5 py-1 rounded-md text-xs font-semibold text-white bg-gradient-to-l from-[#A67C52] to-[#8B633C]">
                      {article.category}
                    </span>
                  )}

                  {article.date && (
                    <span className="inline-flex items-center gap-1.5 text-xs sm:text-sm text-brand-muted font-medium">
                      <CalendarDays className="w-4 h-4 text-brand-gold shrink-0" />
                      <span>{article.date}</span>
                    </span>
                  )}
                </div>

                <div
                  className="text-sm sm:text-base text-[#354642] leading-[2] space-y-4 [&_h2]:text-xl [&_h2]:font-bold [&_h2]:text-brand-green [&_h3]:text-lg [&_h3]:font-bold [&_h3]:text-brand-green [&_strong]:text-brand-ink [&_ul]:list-disc [&_ul]:pr-5 [&_ol]:list-decimal [&_ol]:pr-5"
                  dangerouslySetInnerHTML={{
                    __html: sanitizeBasicHtml(article.description || ""),
                  }}
                />

                <div className="pt-6 border-t border-brand-border flex flex-wrap items-center justify-between gap-4">
                  <Link
                    to="/blog"
                    className="inline-flex items-center gap-2 text-sm font-bold text-brand-green hover:text-brand-gold transition-colors"
                  >
                    <ArrowRight className="w-4 h-4 text-brand-gold ltr:rotate-180" />
                    <span>{t("blog.backToAllArticles")}</span>
                  </Link>

                  <Button to="/orderService" variant="primary" size="md" showArrow>
                    {t("blog.requestLegalConsultation")}
                  </Button>
                </div>
              </div>
            </article>
          )}
        </div>
      </section>
    </div>
  );
}
