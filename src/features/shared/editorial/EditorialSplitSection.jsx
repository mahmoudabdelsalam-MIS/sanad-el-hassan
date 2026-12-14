import React from "react";
import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { useTranslation } from "../../../hooks/useTranslation";
import { hasHtmlContent, sanitizeBasicHtml } from "../../../lib/html";
import SectionHeading from "../heading/SectionHeading";
import LoadingSkeleton from "../loader/LoadingSkeleton";
import { FadeIn } from "../motion/MotionPrimitives";

export default function EditorialSplitSection({
  title,
  subtitle,
  description,
  descriptionHtml,
  image,
  imageAlt,
  linkLabel,
  linkTo = "/",
  highlights = [],
  backgroundClass = "bg-brand-cream",
  isLoading = false,
}) {
  const { t } = useTranslation();
  const resolvedLinkLabel = linkLabel || t("common.moreDetails");
  const showHtml = hasHtmlContent(descriptionHtml);
  const hasImage = Boolean(image);

  return (
    <section
      aria-label={title || "قسم"}
      className={`w-full py-12 sm:py-16 lg:py-20 ${backgroundClass}`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {isLoading ? (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-7 space-y-4">
              {title ? (
                <SectionHeading
                  title={title}
                  variant="stacked"
                  lineWidth="w-10"
                />
              ) : (
                <LoadingSkeleton className="h-8 w-36" />
              )}
              <div className="space-y-2.5 max-w-2xl pt-1">
                <LoadingSkeleton className="h-4 w-full" />
                <LoadingSkeleton className="h-4 w-11/12" />
                <LoadingSkeleton className="h-4 w-4/5" />
              </div>
              <div className="flex flex-wrap gap-2.5 pt-1">
                <LoadingSkeleton className="h-8 w-32 rounded-full" />
                <LoadingSkeleton className="h-8 w-36 rounded-full" />
                <LoadingSkeleton className="h-8 w-28 rounded-full" />
              </div>
              <LoadingSkeleton className="h-5 w-32 mt-2" />
            </div>

            <div className="lg:col-span-5">
              <LoadingSkeleton className="mx-auto max-w-[480px] lg:max-w-none aspect-[16/11] w-full rounded-2xl" />
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 lg:gap-14 items-center">
            {/* Right Column (RTL start): Editorial Text */}
            <FadeIn
              direction="right"
              className={`${hasImage ? "lg:col-span-7" : "lg:col-span-12"} space-y-4`}
            >
              {title && (
                <SectionHeading
                  title={title}
                  variant="stacked"
                  lineWidth="w-10"
                />
              )}

              {subtitle && (
                <h3 className="text-lg sm:text-xl font-bold text-brand-ink leading-snug">
                  {subtitle}
                </h3>
              )}

              {showHtml ? (
                <div
                  className="text-sm sm:text-base text-[#465753] leading-[1.95] max-w-2xl space-y-2.5 [&_strong]:text-brand-ink [&_strong]:font-bold [&_ul]:list-disc [&_ul]:pr-5 [&_li]:mt-1"
                  dangerouslySetInnerHTML={{
                    __html: sanitizeBasicHtml(descriptionHtml),
                  }}
                />
              ) : (
                description && (
                  <p className="text-sm sm:text-base text-[#465753] leading-[1.95] max-w-2xl">
                    {description}
                  </p>
                )
              )}

              {highlights.length > 0 && (
                <div className="pt-1 flex flex-wrap items-center gap-2.5">
                  {highlights.map((item) => (
                    <span
                      key={item}
                      className="inline-flex items-center px-3.5 py-1.5 rounded-full bg-brand-surface border border-brand-border text-xs sm:text-[13px] font-semibold text-brand-green"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              )}

              {linkTo && (
                <div className="pt-2">
                  <Link
                    to={linkTo}
                    className="group inline-flex items-center gap-2 text-sm sm:text-[15px] font-bold text-brand-green hover:text-brand-gold transition-colors duration-200"
                  >
                    <span>{resolvedLinkLabel}</span>
                    <ArrowLeft className="w-4 h-4 text-brand-gold ltr:rotate-180 transition-transform duration-300 ease-out rtl:group-hover:-translate-x-1 ltr:group-hover:translate-x-1" />
                  </Link>
                </div>
              )}
            </FadeIn>

            {/* Left Column (RTL end): Static Editorial Image (only rendered if present) */}
            {hasImage && (
              <div className="lg:col-span-5">
                <div className="mx-auto max-w-[480px] lg:max-w-none aspect-[16/11] w-full rounded-2xl overflow-hidden border border-brand-border bg-brand-surface">
                  <img
                    src={image}
                    alt={imageAlt || title || ""}
                    loading="lazy"
                    className="w-full h-full object-cover object-center"
                  />
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
