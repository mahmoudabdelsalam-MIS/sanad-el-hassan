import React from "react";
import { useSearchParams } from "react-router-dom";
import { useServiceRequestWhy } from "../../hooks/useContact";
import { useTranslation } from "../../hooks/useTranslation";
import PageHero from "../shared/hero/PageHero";
import { FadeIn } from "../shared/motion/MotionPrimitives";
import WhySanadMiniCard from "./components/WhySanadMiniCard";
import OrderServiceForm from "./components/OrderServiceForm";

export default function OrderService() {
  const { t } = useTranslation();
  const [searchParams] = useSearchParams();
  const initialServiceId =
    searchParams.get("serviceId") || searchParams.get("service") || "";

  const { data, isPending } = useServiceRequestWhy();

  return (
    <div className="w-full bg-brand-cream">
      {/* Reused Inner Page Hero Banner */}
      <PageHero
        eyebrow={t("orderService.heroEyebrow")}
        title={t("orderService.heroTitle")}
        subtitle={t("orderService.heroSubtitle")}
      />

      {/* Centered Form + Why Sanad Card Underneath */}
      <section
        aria-label={t("orderService.heroEyebrow")}
        className="w-full py-10 sm:py-14"
      >
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <FadeIn>
            <OrderServiceForm
              initialServiceId={initialServiceId}
              cities={data?.cities}
            />
          </FadeIn>

          <FadeIn delay={0.1}>
            <WhySanadMiniCard
              serviceRequestWhy={data?.serviceRequestWhy}
              isLoading={isPending}
            />
          </FadeIn>
        </div>
      </section>
    </div>
  );
}
