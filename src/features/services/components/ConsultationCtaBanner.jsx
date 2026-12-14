import React from "react";
import { CalendarDays } from "lucide-react";
import { blogContract } from "../../../assets/assets";
import { useTranslation } from "../../../hooks/useTranslation";
import { resolveMediaUrl } from "../../../lib/mediaUrl";
import Button from "../../shared/button/Button";
import LoadingSkeleton from "../../shared/loader/LoadingSkeleton";
import { FadeIn } from "../../shared/motion/MotionPrimitives";

export default function ConsultationCtaBanner({
  consultBanner,
  isLoading = false,
}) {
  const { t } = useTranslation();
  const bannerImage = resolveMediaUrl(consultBanner?.image) || blogContract;
  const title =
    consultBanner?.title?.trim() || t("services.consultTitleFallback");
  const subtitle =
    consultBanner?.subtitle?.trim() || t("services.consultSubtitleFallback");
  const appointmentTitle =
    consultBanner?.appointmentTitle?.trim() ||
    t("services.appointmentTitleFallback");
  const appointmentSubtitle =
    consultBanner?.appointmentSubtitle?.trim() ||
    t("services.appointmentSubtitleFallback");
  const ctaLabel =
    consultBanner?.ctaLabel?.trim() || t("services.consultCtaFallback");

  return (
    <section
      aria-label={title}
      className="w-full pt-6 pb-14 sm:pb-18"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <FadeIn>
          <div className="relative rounded-2xl bg-brand-surface border border-brand-border shadow-[0_14px_34px_-16px_rgba(11,53,46,0.14)] overflow-hidden">
            {/* Subtle Start-Side Editorial Photo Accent */}
            <div
              aria-hidden="true"
              className="hidden lg:block pointer-events-none select-none absolute inset-y-0 start-0 w-[300px] xl:w-[340px]"
            >
              {!isLoading && (
                <img
                  src={bannerImage}
                  alt=""
                  className="w-full h-full object-cover object-center opacity-80"
                />
              )}
              <div className="absolute inset-0 rtl:bg-gradient-to-r ltr:bg-gradient-to-l from-[#FAF8F5] via-[#FAF8F5]/75 to-transparent" />
            </div>

            {/* Foreground Content */}
            <div className="relative z-10 px-6 py-7 sm:px-8 sm:py-8 lg:ps-56 xl:ps-64 flex flex-col lg:flex-row items-center justify-between gap-6">
              {isLoading ? (
                <>
                  <div className="space-y-2.5 w-full max-w-md">
                    <LoadingSkeleton className="h-7 w-64 mx-auto lg:mx-0" />
                    <LoadingSkeleton className="h-4 w-80 mx-auto lg:mx-0" />
                  </div>
                  <div className="flex flex-col sm:flex-row items-center gap-5 sm:gap-7 shrink-0">
                    <div className="flex items-center gap-3">
                      <LoadingSkeleton className="w-11 h-11 rounded-xl shrink-0" />
                      <div className="space-y-1.5">
                        <LoadingSkeleton className="h-4 w-20" />
                        <LoadingSkeleton className="h-3 w-28" />
                      </div>
                    </div>
                    <LoadingSkeleton className="h-12 w-44 rounded-lg" />
                  </div>
                </>
              ) : (
                <>
                  <div className="text-center lg:text-start">
                    <h2 className="text-xl sm:text-2xl font-bold text-brand-green leading-snug">
                      {title}
                    </h2>
                    <p className="mt-1.5 text-sm sm:text-[15px] text-brand-muted">
                      {subtitle}
                    </p>
                  </div>

                  <div className="flex flex-col sm:flex-row items-center gap-5 sm:gap-7 shrink-0">
                    <div className="flex items-center gap-3">
                      <span className="inline-flex items-center justify-center w-11 h-11 rounded-xl bg-brand-sand/85 text-brand-gold shrink-0">
                        <CalendarDays className="w-5 h-5 stroke-[1.7]" />
                      </span>
                      <div className="text-start">
                        <p className="text-sm font-bold text-brand-green leading-tight">
                          {appointmentTitle}
                        </p>
                        <p className="text-xs text-brand-muted mt-0.5">
                          {appointmentSubtitle}
                        </p>
                      </div>
                    </div>

                    <span
                      aria-hidden="true"
                      className="hidden sm:inline-block h-10 w-px bg-brand-border"
                    />

                    {/* Always routes to internal /orderService page */}
                    <Button
                      to="/orderService"
                      variant="primary"
                      size="lg"
                      showArrow
                    >
                      {ctaLabel}
                    </Button>
                  </div>
                </>
              )}
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
