import React from "react";
import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { blogContract } from "../../../assets/assets";
import { useTranslation } from "../../../hooks/useTranslation";
import { resolveMediaUrl } from "../../../lib/mediaUrl";
import SectionHeading from "../../shared/heading/SectionHeading";
import ImageFeatureCard from "../../shared/cards/ImageFeatureCard";
import LoadingSkeleton from "../../shared/loader/LoadingSkeleton";
import {
  FadeIn,
  StaggerContainer,
  StaggerItem,
} from "../../shared/motion/MotionPrimitives";
import { HOME_SERVICES_PREVIEW } from "../data/homeData";

export default function HomeServicesPreview({
  serviceGroups,
  isLoading = false,
}) {
  const { t } = useTranslation();
  const apiGroups = Array.isArray(serviceGroups)
    ? serviceGroups.filter(
        (group) => Array.isArray(group.services) && group.services.length > 0
      )
    : [];

  const cards =
    apiGroups.length > 0
      ? apiGroups.map((group) => ({
          id: group.id,
          title: group.title,
          image: resolveMediaUrl(group.image) || blogContract,
          to: `/services?group=${encodeURIComponent(group.id)}`,
        }))
      : HOME_SERVICES_PREVIEW;

  const cardsKey = cards.map((card) => card.id).join("-");
  const gridColsClass =
    cards.length === 2 ? "md:grid-cols-2 max-w-4xl mx-auto" : "md:grid-cols-3";

  return (
    <section
      aria-label={t("home.servicesTitle")}
      className="relative w-full py-12 sm:py-16 lg:py-20 bg-gradient-to-b from-[#0F3C36] via-[#0B332E] to-[#082622] overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/4 w-96 h-96 rounded-full bg-[#C8A074]/8 blur-3xl"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <FadeIn className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8 sm:mb-10">
          <SectionHeading
            title={t("home.servicesTitle")}
            variant="stacked"
            tone="dark"
            lineWidth="w-10"
          />

          <Link
            to="/services"
            className="group inline-flex items-center gap-2 text-sm font-semibold text-[#D2AC80] hover:text-white transition-colors duration-200 self-start sm:self-auto"
          >
            <span>{t("common.viewAllServices")}</span>
            <ArrowLeft className="w-4 h-4 ltr:rotate-180 transition-transform duration-300 ease-out rtl:group-hover:-translate-x-1 ltr:group-hover:translate-x-1" />
          </Link>
        </FadeIn>

        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 max-w-4xl mx-auto gap-5 sm:gap-6">
            {[1, 2].map((slot) => (
              <div
                key={slot}
                className="rounded-2xl bg-white/[0.06] border border-white/10 overflow-hidden"
              >
                <LoadingSkeleton
                  variant="dark"
                  className="aspect-[16/10] w-full rounded-none"
                />
                <div className="px-5 py-4 flex items-center justify-between gap-3">
                  <LoadingSkeleton variant="dark" className="h-5 w-2/3" />
                  <LoadingSkeleton
                    variant="dark"
                    className="w-9 h-9 rounded-full shrink-0"
                  />
                </div>
              </div>
            ))}
          </div>
        ) : (
          <StaggerContainer
            key={cardsKey}
            stagger={0.09}
            className={`grid grid-cols-1 gap-5 sm:gap-6 ${gridColsClass}`}
          >
            {cards.map((service) => (
              <StaggerItem key={service.id} className="h-full">
                <ImageFeatureCard
                  image={service.image}
                  title={service.title}
                  to={service.to}
                  className="h-full"
                />
              </StaggerItem>
            ))}
          </StaggerContainer>
        )}
      </div>
    </section>
  );
}
