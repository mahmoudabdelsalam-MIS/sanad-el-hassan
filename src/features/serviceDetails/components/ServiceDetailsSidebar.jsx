import React from "react";
import { Link } from "react-router-dom";
import { ChevronLeft, Scale } from "lucide-react";
import { useTranslation } from "../../../hooks/useTranslation";
import Button from "../../shared/button/Button";

export default function ServiceDetailsSidebar({
  serviceId,
  groupTitle,
  relatedServices = [],
}) {
  const { t } = useTranslation();

  return (
    <aside className="space-y-5">
      {/* Consultation CTA Card */}
      <div className="relative rounded-2xl bg-gradient-to-b from-[#0F3F37] via-[#0B352E] to-[#072620] border border-[#C8A074]/25 p-6 text-white shadow-[0_16px_36px_-14px_rgba(11,53,46,0.38)] overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-14 -left-14 w-44 h-44 rounded-full bg-[#C8A074]/10 blur-3xl"
        />

        <div className="relative z-10 space-y-4">
          <div className="flex items-center gap-3">
            <span className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-white/[0.08] border border-[#C8A074]/30 text-[#D2AC80] shrink-0">
              <Scale className="w-5 h-5 stroke-[1.7]" />
            </span>
            <h2 className="text-lg font-bold text-white leading-snug">
              {t("serviceDetails.sidebarTitle")}
            </h2>
          </div>

          <p className="text-xs sm:text-sm text-white/80 leading-relaxed">
            {t("serviceDetails.sidebarSubtitle")}
          </p>

          <div className="space-y-2.5 pt-1">
            <Button
              to={`/orderService?serviceId=${encodeURIComponent(serviceId)}`}
              variant="primary"
              size="md"
              showArrow
              fullWidth
            >
              {t("serviceDetails.requestThisServiceNow")}
            </Button>
            <Button to="/contactUs" variant="outline" size="md" fullWidth>
              {t("common.contactUs")}
            </Button>
          </div>
        </div>
      </div>

      {/* Sibling Services in Same Group */}
      {relatedServices.length > 0 && (
        <div className="rounded-2xl bg-brand-surface border border-brand-border p-5 sm:p-6 shadow-[0_10px_28px_-16px_rgba(11,53,46,0.12)]">
          <div className="flex items-center gap-3 mb-4 pb-3 border-b border-brand-border">
            <h2 className="text-base sm:text-lg font-bold text-brand-green">
              {groupTitle || t("serviceDetails.relatedTitleFallback")}
            </h2>
            <span
              aria-hidden="true"
              className="h-[2px] w-10 bg-gradient-to-l from-brand-gold to-brand-gold/25 rounded-full shrink-0"
            />
          </div>

          <ul className="space-y-1.5">
            {relatedServices.map((item) => (
              <li key={item.id}>
                <Link
                  to={`/services/${item.id}`}
                  className="group flex items-start justify-between gap-2 px-3 py-2.5 rounded-xl text-sm font-medium text-brand-ink hover:bg-brand-sand/75 hover:text-brand-gold transition-all duration-200"
                >
                  <span className="leading-snug">{item.title}</span>
                  <ChevronLeft className="w-4 h-4 text-brand-gold shrink-0 mt-0.5 ltr:rotate-180 transition-transform duration-200 rtl:group-hover:-translate-x-0.5 ltr:group-hover:translate-x-0.5" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}
    </aside>
  );
}
