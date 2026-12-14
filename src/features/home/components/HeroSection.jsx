import React from "react";
import { motion } from "motion/react";
import { heroBg } from "../../../assets/assets";
import { useTranslation } from "../../../hooks/useTranslation";
import { resolveMediaUrl } from "../../../lib/mediaUrl";
import Button from "../../shared/button/Button";
import LoadingSkeleton from "../../shared/loader/LoadingSkeleton";
import { LUXURY_EASE } from "../../shared/motion/MotionPrimitives";
import TrustBar from "./TrustBar";

function mapBannerRoute(rawLink, fallback) {
  if (!rawLink || typeof rawLink !== "string") return fallback;
  const trimmed = rawLink.trim();
  if (!trimmed) return fallback;
  if (trimmed === "/service-req") return "/orderService";
  if (trimmed === "/our-services") return "/services";
  return trimmed;
}

export default function HeroSection({ banner, highlights, isLoading = false }) {
  const { t } = useTranslation();
  const bgImage = resolveMediaUrl(banner?.image) || heroBg;

  const hasDedicatedDescription = Boolean(banner?.description?.trim());
  const eyebrowText = hasDedicatedDescription
    ? banner?.subTitle || t("home.heroEyebrow")
    : t("home.heroEyebrow");

  const headline =
    banner?.title?.trim() || t("home.heroHeadlineFallback");

  const paragraph =
    banner?.description?.trim() ||
    banner?.subTitle?.trim() ||
    t("home.heroParagraphFallback");

  const primaryLabel = banner?.help?.trim() || t("common.requestConsultationNow");
  const primaryLink = mapBannerRoute(banner?.helpLink, "/orderService");
  const isPrimaryExternal = /^https?:\/\//i.test(primaryLink);

  const secondaryLabel = banner?.helpTwo?.trim() || t("common.exploreServices");
  const secondaryLink = mapBannerRoute(banner?.helpTwoLink, "/services");
  const isSecondaryExternal = /^https?:\/\//i.test(secondaryLink);

  return (
    <section
      aria-label={t("home.heroAria")}
      className="relative w-full min-h-[calc(100dvh-102px)] sm:min-h-[calc(100dvh-122px)] lg:h-[calc(100dvh-122px)] flex flex-col"
    >
      {/* Main Hero Banner */}
      <div className="relative w-full flex-1 bg-brand-green overflow-hidden flex items-center">
        {!isLoading && (
          <img
            src={bgImage}
            alt={headline}
            className="absolute inset-0 w-full h-full object-cover object-[28%_center] sm:object-[22%_center] lg:object-left ltr:-scale-x-100 select-none pointer-events-none"
          />
        )}

        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-[#072620]/88 via-[#0B352E]/82 to-[#072620]/94 lg:hidden"
        />

        <svg
          aria-hidden="true"
          viewBox="0 0 1440 540"
          preserveAspectRatio="none"
          className="hidden lg:block absolute inset-0 w-full h-full ltr:-scale-x-100 pointer-events-none"
        >
          <defs>
            <linearGradient id="heroPineGrad" x1="100%" y1="0%" x2="35%" y2="100%">
              <stop offset="0%" stopColor="#082A24" stopOpacity="0.98" />
              <stop offset="52%" stopColor="#0D3C34" stopOpacity="0.97" />
              <stop offset="100%" stopColor="#072721" stopOpacity="0.98" />
            </linearGradient>

            <linearGradient id="heroGoldArc" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#DFBA8E" stopOpacity="0.95" />
              <stop offset="45%" stopColor="#B88E60" stopOpacity="0.65" />
              <stop offset="100%" stopColor="#8C643E" stopOpacity="0.15" />
            </linearGradient>

            <linearGradient id="heroGoldArcSoft" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#DFBA8E" stopOpacity="0.35" />
              <stop offset="60%" stopColor="#B88E60" stopOpacity="0.18" />
              <stop offset="100%" stopColor="#8C643E" stopOpacity="0" />
            </linearGradient>

            <linearGradient id="heroLeftVignette" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#07241F" stopOpacity="0.35" />
              <stop offset="28%" stopColor="#07241F" stopOpacity="0" />
              <stop offset="100%" stopColor="#07241F" stopOpacity="0" />
            </linearGradient>
          </defs>

          <rect x="0" y="0" width="1440" height="540" fill="url(#heroLeftVignette)" />
          <path
            d="M802,0 C702,152 628,332 574,540 L1440,540 L1440,0 Z"
            fill="#0B352E"
            fillOpacity="0.28"
          />
          <path
            d="M830,0 C730,155 656,335 606,540 L1440,540 L1440,0 Z"
            fill="url(#heroPineGrad)"
          />
          <motion.path
            d="M823,0 C723,155 649,335 599,540"
            fill="none"
            stroke="url(#heroGoldArcSoft)"
            strokeWidth="6"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{ duration: 1.15, delay: 0.15, ease: LUXURY_EASE }}
          />
          <motion.path
            d="M830,0 C730,155 656,335 606,540"
            fill="none"
            stroke="url(#heroGoldArc)"
            strokeWidth="2"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{ duration: 1.05, delay: 0.1, ease: LUXURY_EASE }}
          />
        </svg>

        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-[#082A24]/80 to-transparent pointer-events-none"
        />

        <div className="relative z-10 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-9 sm:py-12 lg:py-8">
          {isLoading ? (
            <div className="max-w-[500px] xl:max-w-[530px] space-y-4 sm:space-y-5">
              <LoadingSkeleton variant="dark" className="h-5 w-52" />
              <div className="space-y-3">
                <LoadingSkeleton variant="dark" className="h-10 sm:h-12 w-full" />
                <LoadingSkeleton variant="dark" className="h-10 sm:h-12 w-4/5" />
              </div>
              <div className="space-y-2.5 pt-1">
                <LoadingSkeleton variant="dark" className="h-4 w-full" />
                <LoadingSkeleton variant="dark" className="h-4 w-11/12" />
                <LoadingSkeleton variant="dark" className="h-4 w-3/4" />
              </div>
              <div className="flex flex-wrap items-center gap-3 pt-2 sm:pt-3">
                <LoadingSkeleton variant="dark" className="h-12 w-44 rounded-xl" />
                <LoadingSkeleton variant="dark" className="h-12 w-36 rounded-xl" />
              </div>
            </div>
          ) : (
            <div className="max-w-[500px] xl:max-w-[530px] space-y-3.5 sm:space-y-4 lg:space-y-5">
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.08, ease: LUXURY_EASE }}
                className="flex items-center gap-2.5 sm:gap-3.5"
              >
                <span className="text-xs sm:text-base font-medium text-[#D2AC80] tracking-wide">
                  {eyebrowText}
                </span>
                <motion.span
                  aria-hidden="true"
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: 0.7, delay: 0.25, ease: LUXURY_EASE }}
                  className="h-[1.5px] w-8 sm:w-16 rtl:bg-gradient-to-l ltr:bg-gradient-to-r from-[#D2AC80] to-[#D2AC80]/20 rounded-full shrink-0 rtl:origin-right ltr:origin-left"
                />
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.16, ease: LUXURY_EASE }}
                className="text-[26px] sm:text-4xl lg:text-[44px] xl:text-[48px] font-bold text-white leading-[1.32] lg:leading-[1.28] tracking-tight"
              >
                {headline}
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, delay: 0.28, ease: LUXURY_EASE }}
                className="text-[13.5px] sm:text-base lg:text-[17px] text-white/85 leading-[1.8] lg:leading-[1.85] font-normal max-w-[500px]"
              >
                {paragraph}
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.38, ease: LUXURY_EASE }}
                className="grid grid-cols-1 sm:flex sm:flex-wrap items-center gap-3 pt-2 sm:pt-3"
              >
                <Button
                  to={isPrimaryExternal ? undefined : primaryLink}
                  href={isPrimaryExternal ? primaryLink : undefined}
                  variant="primary"
                  size="lg"
                  showArrow
                  className="w-full sm:w-auto"
                >
                  {primaryLabel}
                </Button>
                <Button
                  to={isSecondaryExternal ? undefined : secondaryLink}
                  href={isSecondaryExternal ? secondaryLink : undefined}
                  variant="outline"
                  size="lg"
                  className="w-full sm:w-auto"
                >
                  {secondaryLabel}
                </Button>
              </motion.div>
            </div>
          )}
        </div>
      </div>

      <TrustBar highlights={highlights} isLoading={isLoading} />
    </section>
  );
}
