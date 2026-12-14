import React from "react";
import { CheckCircle2 } from "lucide-react";
import { aboutCourthouseColumn } from "../../../assets/assets";
import { useTranslation } from "../../../hooks/useTranslation";
import { resolveMediaUrl } from "../../../lib/mediaUrl";
import Button from "../../shared/button/Button";
import SectionHeading from "../../shared/heading/SectionHeading";
import LoadingSkeleton from "../../shared/loader/LoadingSkeleton";
import {
  FadeIn,
  StaggerContainer,
  StaggerItem,
} from "../../shared/motion/MotionPrimitives";

export default function WhySanadSection({
  whySanad,
  aboutUs,
  isLoading = false,
}) {
  const { t } = useTranslation();
  const title =
    whySanad?.title?.trim() ||
    aboutUs?.whyTitle?.trim() ||
    t("about.whyTitleFallback");

  const arrayPoints = Array.isArray(whySanad?.points)
    ? whySanad.points
    : Array.isArray(aboutUs?.points)
      ? aboutUs.points
      : [
          aboutUs?.pointOne,
          aboutUs?.pointTwo,
          aboutUs?.pointThree,
          aboutUs?.pointFour,
        ];

  const apiPoints = arrayPoints
    .map((point) => (typeof point === "string" ? point.trim() : ""))
    .filter(Boolean);

  const points = apiPoints.length > 0 ? apiPoints : t("about.whyPointsFallback");
  const pointsKey = points.join("|");

  const customImage = resolveMediaUrl(whySanad?.image);
  const bgColumnImage = customImage || aboutCourthouseColumn;

  return (
    <section
      aria-label={title}
      className="relative w-full overflow-hidden bg-brand-cream pt-8 pb-12 sm:pt-12 sm:pb-16 lg:pb-20"
    >
      <div
        aria-hidden="true"
        className="hidden md:block pointer-events-none select-none absolute bottom-0 end-0 w-[280px] lg:w-[390px] xl:w-[440px] opacity-55 lg:opacity-90 ltr:-scale-x-100"
      >
        <img
          src={bgColumnImage}
          alt=""
          className="w-full h-auto object-contain object-bottom-left mix-blend-multiply"
        />
        <div className="absolute inset-0 bg-gradient-to-l from-[#F4F0EA] via-transparent to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#F4F0EA] via-transparent to-transparent h-1/4" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12">
          <div className="lg:col-span-9 xl:col-span-8">
            <FadeIn>
              {isLoading ? (
                <div className="flex justify-center mb-6 sm:mb-10">
                  <LoadingSkeleton className="h-8 w-52" />
                </div>
              ) : (
                <SectionHeading
                  title={title}
                  align="center"
                  className="mb-6 sm:mb-10"
                />
              )}
            </FadeIn>

            {isLoading ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-x-8 sm:gap-y-4">
                {[1, 2, 3, 4].map((slot) => (
                  <div
                    key={slot}
                    className="flex items-center gap-3 px-4 py-3.5 rounded-xl bg-brand-surface border border-brand-border/80"
                  >
                    <LoadingSkeleton className="w-5 h-5 rounded-full shrink-0" />
                    <LoadingSkeleton className="h-4 w-4/5" />
                  </div>
                ))}
              </div>
            ) : (
              <StaggerContainer
                key={pointsKey}
                stagger={0.08}
                className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-x-8 sm:gap-y-4"
              >
                {points.map((point) => (
                  <StaggerItem key={point}>
                    <div className="group flex items-center gap-3 px-4 py-3.5 sm:py-3 rounded-xl bg-brand-surface border border-brand-border/80 lg:bg-transparent lg:border-transparent hover:bg-white/75 hover:border-brand-border transition-all duration-300">
                      <CheckCircle2 className="w-5 h-5 text-brand-gold shrink-0 transition-transform duration-300 group-hover:scale-110" />
                      <p className="text-sm sm:text-[15px] font-medium text-brand-ink leading-relaxed">
                        {point}
                      </p>
                    </div>
                  </StaggerItem>
                ))}
              </StaggerContainer>
            )}

            <FadeIn delay={0.2} className="mt-7 sm:mt-9 flex justify-center">
              <Button
                to="/contactUs"
                variant="primary"
                size="lg"
                showArrow
                className="w-full sm:w-auto sm:px-8"
              >
                {t("common.contactUs")}
              </Button>
            </FadeIn>
          </div>
        </div>
      </div>
    </section>
  );
}
