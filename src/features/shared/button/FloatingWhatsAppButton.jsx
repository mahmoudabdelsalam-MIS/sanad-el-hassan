import React from "react";
import { MessageCircle } from "lucide-react";
import { useSocialLinks } from "../../../hooks/useContact";
import { useHomePage } from "../../../hooks/useHome";
import { useTranslation } from "../../../hooks/useTranslation";
import SITE_INFO from "../../../lib/siteInfo";

function resolveWhatsAppHref(socialUrl, rawNumber) {
  if (socialUrl && /^https?:\/\//i.test(socialUrl)) {
    return socialUrl;
  }
  const digits = String(rawNumber || SITE_INFO.whatsappNumber).replace(/\D/g, "");
  return digits ? `https://wa.me/${digits}` : SITE_INFO.whatsappHref;
}

export default function FloatingWhatsAppButton() {
  const { t } = useTranslation();
  const { data: socialData } = useSocialLinks();
  const { data: homeData } = useHomePage();

  const whatsappHref = resolveWhatsAppHref(
    socialData?.socialLinks?.whatsapp_url,
    homeData?.aboutCompany?.whatsappNumber
  );

  return (
    <a
      href={whatsappHref}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={t("common.whatsappAria")}
      className="group fixed bottom-5 end-5 sm:bottom-6 sm:end-6 z-50 inline-flex items-center justify-center"
    >
      <span className="pointer-events-none hidden sm:inline-flex items-center px-3.5 py-1.5 rounded-xl bg-brand-green text-white text-xs font-semibold border border-[#C8A074]/40 shadow-lg whitespace-nowrap absolute end-full me-3 top-1/2 -translate-y-1/2 opacity-0 rtl:translate-x-2 ltr:-translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300 ease-out">
        {t("common.whatsappTooltip")}
      </span>

      <span className="relative inline-flex items-center justify-center w-13 h-13 sm:w-14 sm:h-14 rounded-full bg-[#245952] hover:bg-brand-green text-white border-[2.5px] border-[#C8A074] shadow-[0_10px_28px_-6px_rgba(15,60,54,0.45)] group-hover:shadow-[0_14px_32px_-4px_rgba(15,60,54,0.55)] group-hover:scale-105 group-hover:-translate-y-0.5 active:scale-95 transition-all duration-300 ease-out">
        <MessageCircle className="w-6 h-6 sm:w-7 sm:h-7 stroke-[2]" />
      </span>
    </a>
  );
}
