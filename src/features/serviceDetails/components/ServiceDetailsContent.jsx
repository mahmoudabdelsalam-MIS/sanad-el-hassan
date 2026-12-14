import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { useTranslation } from "../../../hooks/useTranslation";
import { hasHtmlContent, sanitizeBasicHtml } from "../../../lib/html";
import { resolveMediaUrl } from "../../../lib/mediaUrl";
import SectionHeading from "../../shared/heading/SectionHeading";
import Button from "../../shared/button/Button";

export default function ServiceDetailsContent({ service, groupTitle }) {
  const { t } = useTranslation();
  const imageUrl = resolveMediaUrl(service?.image);
  const showDescription = hasHtmlContent(service?.description);

  return (
    <article className="rounded-2xl bg-brand-surface border border-brand-border overflow-hidden shadow-[0_12px_32px_-16px_rgba(11,53,46,0.12)]">
      {imageUrl && (
        <div className="aspect-[16/9] w-full bg-[#182B27] overflow-hidden">
          <img
            src={imageUrl}
            alt={service.title}
            className="w-full h-full object-cover object-center"
          />
        </div>
      )}

      <div className="p-6 sm:p-8 lg:p-10 space-y-6">
        {groupTitle && (
          <div>
            <span className="inline-block px-3.5 py-1 rounded-md text-xs font-semibold text-white bg-gradient-to-l from-[#A67C52] to-[#8B633C]">
              {groupTitle}
            </span>
          </div>
        )}

        {service?.title && (
          <SectionHeading title={service.title} lineWidth="w-12 sm:w-16" />
        )}

        {showDescription && (
          <div
            className="text-sm sm:text-base text-[#354642] leading-[2] space-y-4 [&_h2]:text-xl [&_h2]:font-bold [&_h2]:text-brand-green [&_h3]:text-lg [&_h3]:font-bold [&_h3]:text-brand-green [&_strong]:text-brand-ink [&_ul]:list-disc [&_ul]:pr-5 [&_ol]:list-decimal [&_ol]:pr-5"
            dangerouslySetInnerHTML={{
              __html: sanitizeBasicHtml(service.description),
            }}
          />
        )}

        <div className="pt-6 border-t border-brand-border flex flex-wrap items-center justify-between gap-4">
          <Link
            to="/services"
            className="inline-flex items-center gap-2 text-sm font-bold text-brand-green hover:text-brand-gold transition-colors"
          >
            <ArrowRight className="w-4 h-4 text-brand-gold ltr:rotate-180" />
            <span>{t("serviceDetails.backToAll")}</span>
          </Link>

          <Button
            to={`/orderService?serviceId=${encodeURIComponent(service.id)}`}
            variant="primary"
            size="lg"
            showArrow
          >
            {t("serviceDetails.requestThisService")}
          </Button>
        </div>
      </div>
    </article>
  );
}
