import React from "react";
import { aboutOfficeWall } from "../../../assets/assets";
import { useTranslation } from "../../../hooks/useTranslation";
import { hasHtmlContent, sanitizeBasicHtml } from "../../../lib/html";
import { resolveMediaUrl } from "../../../lib/mediaUrl";
import SectionHeading from "../../shared/heading/SectionHeading";
import LoadingSkeleton from "../../shared/loader/LoadingSkeleton";
import { BrandLogoMark, BrandWordmark } from "../../shared/logo/BrandLogo";
import { FadeIn } from "../../shared/motion/MotionPrimitives";

export default function AboutOverview({ aboutUs, isLoading = false }) {
  const { t } = useTranslation();
  const customImage = resolveMediaUrl(aboutUs?.image);
  const showHtml = hasHtmlContent(aboutUs?.description);

  return (
    <section
      aria-label={t("about.overviewTitle")}
      className="w-full pt-8 pb-4 sm:pt-14 sm:pb-8"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {isLoading ? (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-7 space-y-4">
              <SectionHeading
                title={t("about.overviewTitle")}
                lineWidth="w-12 sm:w-20"
              />
              <div className="space-y-2.5 max-w-2xl">
                <LoadingSkeleton className="h-4 w-full" />
                <LoadingSkeleton className="h-4 w-11/12" />
                <LoadingSkeleton className="h-4 w-10/12" />
                <LoadingSkeleton className="h-4 w-3/4" />
              </div>
            </div>
            <div className="lg:col-span-5">
              <LoadingSkeleton className="aspect-[16/10] w-full rounded-2xl" />
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 lg:gap-12 items-center">
            <FadeIn
              direction="right"
              className="lg:col-span-7 space-y-3.5 sm:space-y-5"
            >
              <SectionHeading
                title={t("about.overviewTitle")}
                lineWidth="w-12 sm:w-20"
              />

              {showHtml ? (
                <div
                  className="text-sm sm:text-base lg:text-[17px] text-[#354642] leading-[1.95] sm:leading-[2] font-normal max-w-2xl space-y-2.5 [&_strong]:text-brand-ink [&_strong]:font-bold"
                  dangerouslySetInnerHTML={{
                    __html: sanitizeBasicHtml(aboutUs.description),
                  }}
                />
              ) : (
                <p className="text-sm sm:text-base lg:text-[17px] text-[#354642] leading-[1.95] sm:leading-[2] font-normal max-w-2xl">
                  {t("about.overviewFallback")}
                </p>
              )}
            </FadeIn>

            <div className="lg:col-span-5">
              {customImage ? (
                <div className="aspect-[16/10] w-full rounded-2xl overflow-hidden border border-brand-border shadow-[0_16px_36px_-14px_rgba(11,53,46,0.24)] bg-brand-surface">
                  <img
                    src={customImage}
                    alt="مقر مكتب سند الحسّان للمحاماة والتوثيق والاستشارات القانونية"
                    className="w-full h-full object-cover object-center"
                  />
                </div>
              ) : (
                <div className="relative aspect-[16/10] w-full rounded-2xl overflow-hidden border border-brand-border shadow-[0_16px_36px_-14px_rgba(11,53,46,0.24)] bg-[#1C1713]">
                  <img
                    src={aboutOfficeWall}
                    alt="مقر مكتب سند الحسّان للمحاماة والتوثيق والاستشارات القانونية"
                    className="w-full h-full object-cover object-center scale-[1.22] sm:scale-100"
                  />

                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-black/15 pointer-events-none"
                  />

                  <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-4 select-none pointer-events-none">
                    <div className="flex flex-col items-center -mt-1 sm:-mt-2 max-w-[36%] sm:max-w-[34%]">
                      <BrandLogoMark
                        variant="metallic"
                        className="w-8 h-6 sm:w-12 sm:h-10 lg:w-14 lg:h-11 drop-shadow-[0_3px_10px_rgba(0,0,0,0.65)]"
                      />
                      <BrandWordmark
                        variant="gold"
                        className="mt-2 sm:mt-3 h-4 sm:h-6 lg:h-7 w-auto drop-shadow-[0_2px_8px_rgba(0,0,0,0.85)]"
                      />
                      <span className="mt-1 sm:mt-1.5 text-[8px] sm:text-[10px] lg:text-[11px] font-medium text-[#E5C9A3]/90 leading-snug drop-shadow-[0_1px_6px_rgba(0,0,0,0.85)]">
                        للمحاماة والتوثيق والاستشارات القانونية
                      </span>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
