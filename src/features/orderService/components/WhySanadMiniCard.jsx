import React from "react";
import {
  Award,
  Handshake,
  Scale,
  ShieldCheck,
  Target,
  Users,
} from "lucide-react";
import { useTranslation } from "../../../hooks/useTranslation";
import SectionHeading from "../../shared/heading/SectionHeading";
import LoadingSkeleton from "../../shared/loader/LoadingSkeleton";

const ICON_MAP = {
  scales: Scale,
  award: Award,
  target: Target,
  handshake: Handshake,
  shield: ShieldCheck,
  team: Users,
};

const DEFAULT_ITEMS = [
  { icon: "target", title: "حلول عملية بكفاءة عالية" },
  { icon: "team", title: "فريق قانوني متخصص" },
  { icon: "shield", title: "السرية والموثوقية" },
];

export default function WhySanadMiniCard({
  serviceRequestWhy,
  isLoading = false,
}) {
  const { t } = useTranslation();
  const title =
    serviceRequestWhy?.title?.trim() || t("orderService.whyTitleFallback");

  const apiItems = Array.isArray(serviceRequestWhy?.items)
    ? serviceRequestWhy.items.filter(
        (item) => typeof item?.title === "string" && item.title.trim()
      )
    : [];

  const items = apiItems.length > 0 ? apiItems : DEFAULT_ITEMS;

  return (
    <aside
      aria-label={title}
      className="rounded-2xl bg-brand-surface border border-brand-border p-6 sm:p-8 shadow-[0_10px_28px_-16px_rgba(11,53,46,0.12)]"
    >
      {isLoading ? (
        <>
          <div className="flex justify-center mb-6">
            <LoadingSkeleton className="h-7 w-44" />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3">
            {[1, 2, 3].map((slot, index) => (
              <div
                key={slot}
                className={`flex flex-col items-center text-center px-4 py-4 sm:py-2 ${
                  index !== 0
                    ? "border-t sm:border-t-0 sm:border-s border-brand-border"
                    : ""
                }`}
              >
                <LoadingSkeleton className="w-12 h-12 rounded-xl mb-3" />
                <LoadingSkeleton className="h-4 w-32" />
              </div>
            ))}
          </div>
        </>
      ) : (
        <>
          <SectionHeading
            title={title}
            align="center"
            lineWidth="w-12 sm:w-16"
            className="mb-6"
          />

          {/* 3-Column Highlights (explicit inner dividers only — no outer borders) */}
          <div className="grid grid-cols-1 sm:grid-cols-3">
            {items.map((item, index) => {
              const Icon = ICON_MAP[item.icon] || ShieldCheck;
              return (
                <div
                  key={`${item.title}-${index}`}
                  className={`group flex flex-col items-center text-center px-4 py-4 sm:py-2 ${
                    index !== 0
                      ? "border-t sm:border-t-0 sm:border-s border-brand-border"
                      : ""
                  }`}
                >
                  <span className="mb-3 inline-flex items-center justify-center w-12 h-12 rounded-xl bg-brand-sand/85 text-brand-gold transition-all duration-300 group-hover:bg-brand-green group-hover:text-[#D2AC80] group-hover:scale-105">
                    <Icon className="w-6 h-6 stroke-[1.65]" />
                  </span>
                  <p className="text-sm sm:text-[15px] font-bold text-brand-ink leading-snug">
                    {item.title}
                  </p>
                </div>
              );
            })}
          </div>
        </>
      )}
    </aside>
  );
}
