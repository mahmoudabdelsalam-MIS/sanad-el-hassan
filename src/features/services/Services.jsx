import React, { useEffect, useMemo, useState } from "react";
import { useLocation, useSearchParams } from "react-router-dom";
import { useServiceGroups } from "../../hooks/useServices";
import { useTranslation } from "../../hooks/useTranslation";
import PageHero from "../shared/hero/PageHero";
import LoadingSkeleton from "../shared/loader/LoadingSkeleton";
import ServicesTabs from "./components/ServicesTabs";
import ServicesCategorySection from "./components/ServicesCategorySection";
import ConsultationCtaBanner from "./components/ConsultationCtaBanner";

export default function Services() {
  const { t } = useTranslation();
  const [searchParams, setSearchParams] = useSearchParams();
  const location = useLocation();
  const { data, isPending } = useServiceGroups();

  const groups = useMemo(() => {
    return Array.isArray(data?.serviceGroups)
      ? data.serviceGroups.filter(
          (group) => Array.isArray(group.services) && group.services.length > 0
        )
      : [];
  }, [data]);

  const tabs = useMemo(
    () =>
      groups.map((group) => ({
        key: group.id,
        label: group.title,
      })),
    [groups]
  );

  const requestedGroup =
    searchParams.get("group") || searchParams.get("type") || "";
  const [selectedTab, setSelectedTab] = useState("");

  const activeTab = useMemo(() => {
    if (!groups.length) return "";
    if (selectedTab && groups.some((g) => g.id === selectedTab)) {
      return selectedTab;
    }
    if (requestedGroup) {
      const matched = groups.find(
        (g, idx) =>
          g.id === requestedGroup ||
          (requestedGroup === "individuals" && idx === 0) ||
          (requestedGroup === "corporate" && idx === 1)
      );
      if (matched) return matched.id;
    }
    return groups[0].id;
  }, [groups, selectedTab, requestedGroup]);

  useEffect(() => {
    if (isPending || !requestedGroup || !groups.length) return;
    const matched = groups.find(
      (g, idx) =>
        g.id === requestedGroup ||
        (requestedGroup === "individuals" && idx === 0) ||
        (requestedGroup === "corporate" && idx === 1)
    );
    if (matched) {
      const target = document.getElementById(matched.id);
      target?.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, [groups, requestedGroup, isPending]);

  useEffect(() => {
    if (!isPending && location.hash) {
      const targetId = location.hash.replace("#", "");
      const element = document.getElementById(targetId);
      element?.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  }, [location.hash, groups, isPending]);

  const handleTabChange = (tabKey) => {
    setSelectedTab(tabKey);
    setSearchParams({ group: tabKey }, { replace: true });
    const target = document.getElementById(tabKey);
    target?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div className="w-full bg-brand-cream">
      <PageHero
        eyebrow={t("services.heroEyebrow")}
        title={t("services.heroTitle")}
        subtitle={t("services.heroSubtitle")}
      />

      {isPending ? (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 space-y-10">
          {/* Tabs skeleton */}
          <div className="flex items-center justify-center gap-3">
            <LoadingSkeleton className="h-11 w-40 rounded-full" />
            <LoadingSkeleton className="h-11 w-48 rounded-full" />
          </div>

          {/* 2 Service Category Skeletons */}
          {[1, 2].map((sectionSlot) => (
            <div key={sectionSlot} className="space-y-6">
              <LoadingSkeleton className="h-7 w-56" />
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
                {[1, 2, 3, 4, 5, 6].map((cardSlot) => (
                  <div
                    key={cardSlot}
                    className="rounded-2xl bg-brand-surface border border-brand-border p-5 space-y-3"
                  >
                    <LoadingSkeleton className="w-12 h-12 rounded-xl mx-auto" />
                    <LoadingSkeleton className="h-4 w-4/5 mx-auto" />
                    <LoadingSkeleton className="h-3 w-full" />
                    <LoadingSkeleton className="h-3 w-3/4 mx-auto" />
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      ) : groups.length > 0 ? (
        <>
          <ServicesTabs
            tabs={tabs}
            activeTab={activeTab}
            onTabChange={handleTabChange}
          />

          {groups.map((group) => (
            <ServicesCategorySection
              key={group.id}
              id={group.id}
              title={group.title}
              services={group.services}
              variant={group.tone === "dark" ? "dark" : "light"}
            />
          ))}
        </>
      ) : (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="rounded-2xl bg-brand-surface border border-brand-border p-10 text-center text-sm text-brand-muted">
            {t("services.emptyMessage")}
          </div>
        </div>
      )}

      <ConsultationCtaBanner
        consultBanner={data?.consultBanner}
        isLoading={isPending}
      />
    </div>
  );
}
