import React, { useEffect, useMemo } from "react";
import { useParams } from "react-router-dom";
import { useServiceDetails, useServiceGroups } from "../../hooks/useServices";
import { useTranslation } from "../../hooks/useTranslation";
import { useBreadCrumb } from "../../context/breadcrumb/BreadCrumbContext";
import PageHero from "../shared/hero/PageHero";
import Button from "../shared/button/Button";
import { FadeIn } from "../shared/motion/MotionPrimitives";
import ServiceDetailsContent from "./components/ServiceDetailsContent";
import ServiceDetailsSidebar from "./components/ServiceDetailsSidebar";

export default function ServiceDetails() {
  const { t } = useTranslation();
  const { id } = useParams();
  const { data, isLoading, isError } = useServiceDetails(id);
  const { data: groupsData } = useServiceGroups();
  const { setBreadcrumbs } = useBreadCrumb();

  const service = data?.service;

  const { parentGroup, relatedServices } = useMemo(() => {
    const groups = Array.isArray(groupsData?.serviceGroups)
      ? groupsData.serviceGroups
      : [];

    if (!service) {
      return { parentGroup: null, relatedServices: [] };
    }

    const foundGroup =
      groups.find((group) => group.id === service.typeID) ||
      groups.find((group) =>
        (group.services || []).some((item) => item.id === service.id)
      ) ||
      null;

    const siblings = (foundGroup?.services || []).filter(
      (item) => item.id !== service.id
    );

    return { parentGroup: foundGroup, relatedServices: siblings };
  }, [groupsData, service]);

  useEffect(() => {
    if (service?.title) {
      setBreadcrumbs([
        { label: t("nav.home"), to: "/" },
        { label: t("nav.services"), to: "/services" },
        { label: service.title },
      ]);
    }
  }, [service?.title, setBreadcrumbs, t]);

  return (
    <div className="w-full bg-brand-cream">
      <PageHero
        eyebrow={parentGroup?.title || t("nav.services")}
        title={service?.title || ""}
      />

      <section aria-label={service?.title || t("nav.services")} className="w-full py-10 sm:py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {isLoading ? (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 animate-pulse">
              <div className="lg:col-span-8 rounded-2xl bg-brand-surface border border-brand-border p-8 space-y-5">
                <div className="h-6 w-32 rounded bg-brand-sand" />
                <div className="h-8 w-3/4 rounded bg-brand-sand" />
                <div className="h-32 w-full rounded bg-brand-sand/70" />
              </div>
              <div className="lg:col-span-4 rounded-2xl bg-brand-surface border border-brand-border p-6 h-64" />
            </div>
          ) : isError || !service ? (
            <div className="max-w-2xl mx-auto rounded-2xl bg-brand-surface border border-brand-border p-10 text-center space-y-4">
              <h2 className="text-xl font-bold text-brand-green">
                {t("serviceDetails.notFoundTitle")}
              </h2>
              <Button to="/services" variant="primary" size="md">
                {t("serviceDetails.backToAll")}
              </Button>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              <FadeIn direction="right" className="lg:col-span-8">
                <ServiceDetailsContent
                  service={service}
                  groupTitle={parentGroup?.title}
                />
              </FadeIn>

              <FadeIn
                direction="left"
                delay={0.08}
                className="lg:col-span-4 lg:sticky lg:top-24"
              >
                <ServiceDetailsSidebar
                  serviceId={service.id}
                  groupTitle={parentGroup?.title}
                  relatedServices={relatedServices}
                />
              </FadeIn>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
