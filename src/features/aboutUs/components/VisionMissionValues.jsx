import React from "react";
import { Eye, Gem, Target } from "lucide-react";
import { useTranslation } from "../../../hooks/useTranslation";
import { hasHtmlContent, sanitizeBasicHtml } from "../../../lib/html";
import LoadingSkeleton from "../../shared/loader/LoadingSkeleton";
import {
  FadeIn,
  StaggerContainer,
  StaggerItem,
} from "../../shared/motion/MotionPrimitives";

export default function VisionMissionValues({
  vision,
  mission,
  rateUs,
  isLoading = false,
}) {
  const { t } = useTranslation();

  const pillars = [
    {
      id: "vision",
      title: t("about.visionTitle"),
      html: vision?.description,
      fallback: t("about.visionFallback"),
      icon: Eye,
    },
    {
      id: "mission",
      title: t("about.missionTitle"),
      html: mission?.description,
      fallback: t("about.missionFallback"),
      icon: Target,
    },
    {
      id: "values",
      title: t("about.valuesTitle"),
      html: rateUs?.description,
      fallback: t("about.valuesFallback"),
      icon: Gem,
    },
  ];

  return (
    <section aria-label="رؤيتنا ورسالتنا وقيمنا" className="w-full py-5 sm:py-7">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <FadeIn>
          <div className="rounded-2xl bg-gradient-to-b from-[#0F3C36] via-[#0C342F] to-[#082622] border border-[#C8A074]/25 shadow-[0_16px_36px_-14px_rgba(15,60,54,0.35)] overflow-hidden">
            {isLoading ? (
              <div className="grid grid-cols-1 md:grid-cols-3">
                {[1, 2, 3].map((slot, index) => (
                  <div
                    key={slot}
                    className={`p-6 sm:p-7 lg:p-8 space-y-4 ${
                      index !== 0
                        ? "border-t md:border-t-0 md:border-s border-white/12"
                        : ""
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <LoadingSkeleton
                        variant="dark"
                        className="w-10 h-10 rounded-xl shrink-0"
                      />
                      <LoadingSkeleton variant="dark" className="h-6 w-24" />
                    </div>
                    <div className="space-y-2.5">
                      <LoadingSkeleton variant="dark" className="h-4 w-full" />
                      <LoadingSkeleton variant="dark" className="h-4 w-5/6" />
                      <LoadingSkeleton variant="dark" className="h-4 w-2/3" />
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <StaggerContainer
                stagger={0.1}
                className="grid grid-cols-1 md:grid-cols-3"
              >
                {pillars.map((item, index) => {
                  const Icon = item.icon;
                  const showHtml = hasHtmlContent(item.html);

                  return (
                    <StaggerItem
                      key={item.id}
                      className={
                        index !== 0
                          ? "border-t md:border-t-0 md:border-s border-white/12"
                          : ""
                      }
                    >
                      <article className="group relative h-full p-6 sm:p-7 lg:p-8 transition-all duration-300 ease-out hover:bg-brand-surface">
                        <span
                          aria-hidden="true"
                          className="absolute top-0 inset-x-8 h-[2.5px] bg-brand-gold scale-x-0 group-hover:scale-x-100 transition-transform duration-300 ease-out origin-center rounded-full"
                        />

                        <div className="flex items-center gap-3 mb-3 sm:mb-3.5">
                          <span className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-white/[0.08] border border-[#C8A074]/30 text-[#D2AC80] transition-all duration-300 group-hover:bg-brand-sand group-hover:border-brand-gold/30 group-hover:text-brand-gold group-hover:scale-105 shrink-0">
                            <Icon className="w-5 h-5 stroke-[1.7]" />
                          </span>
                          <h2 className="text-lg sm:text-xl lg:text-[22px] font-bold text-white transition-colors duration-300 group-hover:text-brand-green">
                            {item.title}
                          </h2>
                        </div>

                        {showHtml ? (
                          <div
                            className="text-sm sm:text-[15px] text-white/80 leading-[1.85] transition-colors duration-300 group-hover:text-[#354642] space-y-1.5 [&_ul]:space-y-1.5 [&_li]:list-none [&_strong]:text-[#E8CFA8] group-hover:[&_strong]:text-brand-green"
                            dangerouslySetInnerHTML={{
                              __html: sanitizeBasicHtml(item.html),
                            }}
                          />
                        ) : (
                          <p className="text-sm sm:text-[15px] text-white/80 leading-[1.85] transition-colors duration-300 group-hover:text-[#354642]">
                            {item.fallback}
                          </p>
                        )}
                      </article>
                    </StaggerItem>
                  );
                })}
              </StaggerContainer>
            )}
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
