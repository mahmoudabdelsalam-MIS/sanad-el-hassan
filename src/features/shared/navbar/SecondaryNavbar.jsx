import React, { useCallback, useRef, useState } from "react";
import { ChevronDown, Globe, Mail, MapPin, Phone } from "lucide-react";
import useClickOutside from "../../../hooks/useClickOutside";
import { useCallUs } from "../../../hooks/useContact";
import { useTranslation } from "../../../hooks/useTranslation";
import { setLang } from "../../../lib/language";
import SITE_INFO from "../../../lib/siteInfo";
import LoadingSkeleton from "../loader/LoadingSkeleton";

const LANGUAGES = [
  { code: "ar", short: "AR", label: "العربية" },
  { code: "en", short: "EN", label: "English" },
];

export default function SecondaryNavbar({
  showLocation = true,
  lang: controlledLang,
  onLangChange,
}) {
  const { t, lang: storedLang } = useTranslation();
  const [isLangOpen, setIsLangOpen] = useState(false);
  const dropdownRef = useRef(null);

  const currentLang = (controlledLang ?? storedLang).toLowerCase();
  const { data: callUsData, isPending } = useCallUs();
  const callUs = callUsData?.CallUs;

  const email = callUs?.email?.trim() || SITE_INFO.email;
  const phone = callUs?.phone?.trim() || SITE_INFO.phoneDisplay;
  const phoneHref = `tel:${phone.replace(/\s+/g, "")}`;

  const rawAddress =
    currentLang === "en"
      ? callUs?.address?.trim() || callUs?.ar_address?.trim()
      : callUs?.ar_address?.trim() || callUs?.address?.trim();
  const locationText = rawAddress
    ? rawAddress
        .split("\n")
        .map((line) => line.trim())
        .filter(Boolean)
        .join(" - ")
    : t("common.location");

  const closeLang = useCallback(() => setIsLangOpen(false), []);

  useClickOutside(dropdownRef, closeLang, isLangOpen);

  const handleSelectLang = (code) => {
    const saved = setLang(code);
    onLangChange?.(saved);
    setIsLangOpen(false);
  };

  return (
    <div className="w-full bg-brand-green text-[#EDF2F0] border-b border-white/10 text-xs sm:text-[13px]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-9 sm:h-10 flex items-center justify-between gap-3">
        {showLocation ? (
          <div className="hidden md:flex items-center gap-1.5 text-white/90 min-w-0">
            <MapPin className="w-3.5 h-3.5 text-[#C79D71] shrink-0" />
            {isPending ? (
              <LoadingSkeleton variant="dark" className="h-3.5 w-44" />
            ) : (
              <span className="truncate">{locationText}</span>
            )}
          </div>
        ) : (
          <div className="hidden md:block" />
        )}

        <div className="w-full md:w-auto flex items-center justify-between md:justify-end gap-3 sm:gap-4">
          <div className="flex items-center gap-3 sm:gap-4 min-w-0">
            {isPending ? (
              <>
                <LoadingSkeleton
                  variant="dark"
                  className="hidden sm:block h-3.5 w-36"
                />
                <span
                  className="hidden sm:inline-block h-3.5 w-px bg-white/20"
                  aria-hidden="true"
                />
                <LoadingSkeleton variant="dark" className="h-3.5 w-28" />
              </>
            ) : (
              <>
                <a
                  href={`mailto:${email}`}
                  className="group hidden sm:flex items-center gap-1.5 text-white/90 hover:text-[#DFB98E] transition-colors duration-200"
                >
                  <Mail className="w-3.5 h-3.5 text-[#C79D71] shrink-0 transition-transform duration-200 group-hover:scale-110" />
                  <span dir="ltr">{email}</span>
                </a>

                <span
                  className="hidden sm:inline-block h-3.5 w-px bg-white/20"
                  aria-hidden="true"
                />

                <a
                  href={phoneHref}
                  className="group flex items-center gap-1.5 text-white/90 hover:text-[#DFB98E] transition-colors duration-200"
                >
                  <Phone className="w-3.5 h-3.5 text-[#C79D71] shrink-0 transition-transform duration-200 group-hover:scale-110" />
                  <span dir="ltr" className="font-medium tracking-wide">
                    {phone}
                  </span>
                </a>
              </>
            )}
          </div>

          <div className="flex items-center gap-3 sm:gap-4 shrink-0">
            <span
              className="hidden sm:inline-block h-3.5 w-px bg-white/20"
              aria-hidden="true"
            />

            <div className="relative" ref={dropdownRef}>
              <button
                type="button"
                onClick={() => setIsLangOpen((prev) => !prev)}
                aria-expanded={isLangOpen}
                aria-haspopup="listbox"
                aria-label={t("nav.changeLanguage")}
                className="group flex items-center gap-1.5 text-white/95 hover:text-[#DFB98E] transition-colors duration-200 cursor-pointer py-1"
              >
                <Globe className="w-3.5 h-3.5 text-[#C79D71] shrink-0 transition-transform duration-300 group-hover:rotate-12" />
                <span className="font-semibold tracking-wide uppercase">
                  {currentLang}
                </span>
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform duration-300 ease-out ${
                    isLangOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              <div
                role="listbox"
                className={`absolute end-0 mt-1.5 w-32 rounded-lg bg-white text-brand-ink shadow-lg ring-1 ring-black/5 py-1 z-50 rtl:origin-top-left ltr:origin-top-right transition-all duration-200 ease-out ${
                  isLangOpen
                    ? "opacity-100 visible translate-y-0 scale-100"
                    : "opacity-0 invisible -translate-y-1.5 scale-95 pointer-events-none"
                }`}
              >
                {LANGUAGES.map((item) => {
                  const isSelected = currentLang === item.code;
                  return (
                    <button
                      key={item.code}
                      type="button"
                      role="option"
                      aria-selected={isSelected}
                      onClick={() => handleSelectLang(item.code)}
                      className={`w-full px-3 py-1.5 text-start text-xs flex items-center justify-between transition-colors duration-150 cursor-pointer ${
                        isSelected
                          ? "bg-brand-sand text-brand-gold font-bold"
                          : "hover:bg-brand-cream hover:text-brand-gold text-[#1D312C]"
                      }`}
                    >
                      <span>{item.label}</span>
                      <span className="text-[11px] opacity-70">{item.short}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
