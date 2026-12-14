import React from "react";
import { Link } from "react-router-dom";
import { Clock, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { useCallUs, useSocialLinks } from "../../../hooks/useContact";
import { useTranslation } from "../../../hooks/useTranslation";
import SITE_INFO from "../../../lib/siteInfo";
import LoadingSkeleton from "../loader/LoadingSkeleton";
import { BrandLogoMark, BrandWordmark } from "../logo/BrandLogo";

const CURRENT_YEAR = new Date().getFullYear();

function normalizeExternalUrl(rawUrl) {
  if (!rawUrl || typeof rawUrl !== "string") return "";
  const trimmed = rawUrl.trim();
  if (!trimmed) return "";
  if (/^(https?:\/\/|mailto:|tel:)/i.test(trimmed)) return trimmed;
  return `https://${trimmed}`;
}

function SocialIcon({ type }) {
  switch (type) {
    case "whatsapp":
      return <MessageCircle className="w-4 h-4 stroke-[1.8]" />;
    case "mail":
      return <Mail className="w-4 h-4 stroke-[1.8]" />;
    case "x":
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className="w-3.5 h-3.5" aria-hidden="true">
          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
        </svg>
      );
    case "linkedin":
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4" aria-hidden="true">
          <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
        </svg>
      );
    case "instagram":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4" aria-hidden="true">
          <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
          <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
          <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
        </svg>
      );
    case "facebook":
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4" aria-hidden="true">
          <path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4z" />
        </svg>
      );
    case "youtube":
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4" aria-hidden="true">
          <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12z" />
        </svg>
      );
    case "tiktok":
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4" aria-hidden="true">
          <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64c.298 0 .593.057.87.17V9.4a6.33 6.33 0 0 0-1-.08A6.34 6.34 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1.04-.1z" />
        </svg>
      );
    case "snapchat":
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4" aria-hidden="true">
          <path d="M12.206 2.024c-2.615 0-4.762 1.484-5.492 3.922-.293.978-.24 2.66-.195 3.597-.29.152-.618.215-.95.215-.267 0-.542-.054-.803-.16a.83.83 0 0 0-.312-.062c-.35 0-.695.21-.824.53a.796.796 0 0 0 .356 1.007c.418.234.972.37 1.38.573.17.084.22.244.155.442-.393 1.2-1.45 2.578-3.278 3.012a.77.77 0 0 0-.593.752c0 .394.303.726.715.815.637.136 1.32.226 1.802.387.12.04.198.187.243.428.084.457.207.882.785.882.22 0 .485-.044.788-.088.396-.058.85-.125 1.375-.125.323 0 .662.037 1.005.12.712.172 1.32.633 2.067 1.198.54.408 1.15.87 1.883.87.734 0 1.344-.462 1.884-.87.746-.565 1.355-1.026 2.067-1.198.343-.083.682-.12 1.005-.12.525 0 .979.067 1.375.125.303.044.568.088.788.088.578 0 .7-.425.785-.882.045-.241.123-.388.243-.428.482-.16 1.165-.251 1.802-.387a.81.81 0 0 0 .715-.815.77.77 0 0 0-.593-.752c-1.828-.434-2.885-1.812-3.278-3.012-.065-.198-.015-.358.155-.442.408-.203.962-.339 1.38-.573a.796.796 0 0 0 .356-1.007.88.88 0 0 0-.824-.53.83.83 0 0 0-.312.062c-.26.106-.536.16-.803.16-.332 0-.66-.063-.95-.215.045-.937.098-2.619-.195-3.597-.73-2.438-2.877-3.922-5.492-3.922z" />
        </svg>
      );
    default:
      return null;
  }
}

export default function Footer() {
  const { t, lang } = useTranslation();
  const { data: callUsResponse, isPending: isCallUsPending } = useCallUs();
  const { data: socialResponse, isPending: isSocialPending } = useSocialLinks();
  const isContactLoading = isCallUsPending;

  const importantLinks = [
    { label: t("nav.home"), to: "/" },
    { label: t("footer.requestServiceLink"), to: "/orderService" },
    { label: t("nav.aboutUs"), to: "/aboutUs" },
    { label: t("nav.contactUs"), to: "/contactUs" },
    { label: t("footer.servicesLink"), to: "/services" },
    { label: t("nav.blog"), to: "/blog" },
  ];

  // Prefer /getCallUs fields, falling back to /getSocialLink's callUs object when null
  const primaryCallUs = callUsResponse?.CallUs;
  const secondaryCallUs = socialResponse?.callUs;
  const pickField = (key) =>
    primaryCallUs?.[key]?.trim() || secondaryCallUs?.[key]?.trim() || "";

  const socialLinks = socialResponse?.socialLinks;

  const phone = pickField("phone") || SITE_INFO.phoneDisplay;
  const phoneHref = `tel:${phone.replace(/\s+/g, "")}`;
  const email = pickField("email") || SITE_INFO.email;
  const emailHref = `mailto:${email}`;

  const rawAddress =
    lang === "en"
      ? pickField("address") || pickField("ar_address")
      : pickField("ar_address") || pickField("address");
  const addressText = rawAddress
    ? rawAddress
        .split("\n")
        .map((line) => line.trim())
        .filter(Boolean)
        .join(lang === "en" ? ", " : "، ")
    : t("common.location");

  const workDays =
    lang === "en"
      ? pickField("en_workDays") || pickField("workDays")
      : pickField("workDays") || pickField("en_workDays");
  const workHours =
    lang === "en"
      ? pickField("en_workHours") || pickField("workHours")
      : pickField("workHours") || pickField("en_workHours");
  const hoursText =
    workDays || workHours
      ? [workDays, workHours].filter(Boolean).join(" — ")
      : t("common.workHoursFallback").join(" — ");

  const footerAbout =
    callUsResponse?.footerAbout?.trim() ||
    socialResponse?.footerAbout?.trim() ||
    callUsResponse?.footer?.about?.[lang]?.trim() ||
    socialResponse?.footer?.about?.[lang]?.trim() ||
    (lang === "en"
      ? pickField("footer_about") || pickField("ar_footer_about")
      : pickField("ar_footer_about") || pickField("footer_about")) ||
    t("footer.aboutFallback");

  const footerFollow =
    callUsResponse?.footerFollow?.trim() ||
    socialResponse?.footerFollow?.trim() ||
    callUsResponse?.footer?.follow?.[lang]?.trim() ||
    socialResponse?.footer?.follow?.[lang]?.trim() ||
    (lang === "en"
      ? pickField("footer_follow") || pickField("ar_footer_follow")
      : pickField("ar_footer_follow") || pickField("footer_follow")) ||
    t("footer.followFallback");

  const configuredSocials = [
    { key: "twitter", label: t("footer.social.x"), icon: "x" },
    { key: "linkedIn", label: t("footer.social.linkedin"), icon: "linkedin" },
    { key: "instagram", label: t("footer.social.instagram"), icon: "instagram" },
    { key: "facebook", label: t("footer.social.facebook"), icon: "facebook" },
    { key: "youtube", label: t("footer.social.youtube"), icon: "youtube" },
    { key: "tiktok", label: t("footer.social.tiktok"), icon: "tiktok" },
    { key: "snapchat", label: t("footer.social.snapchat"), icon: "snapchat" },
  ]
    .map((item) => ({
      ...item,
      href: normalizeExternalUrl(socialLinks?.[item.key]),
    }))
    .filter((item) => Boolean(item.href));

  const socialItems = [
    {
      label: t("footer.social.whatsapp"),
      href:
        normalizeExternalUrl(socialLinks?.whatsapp_url) ||
        SITE_INFO.whatsappHref,
      icon: "whatsapp",
    },
    ...configuredSocials,
    {
      label: t("footer.social.email"),
      href: emailHref,
      icon: "mail",
    },
  ];

  return (
    <footer className="w-full bg-gradient-to-b from-[#0F3C36] via-[#0B302B] to-[#082420] text-white/90 border-t-2 border-brand-gold/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-14">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          <div className="lg:col-span-3 flex flex-col items-start space-y-3.5">
            <Link to="/" className="group inline-flex flex-col items-start gap-2.5">
              <BrandLogoMark
                variant="metallic"
                className="w-12 h-10 transition-transform duration-300 group-hover:scale-105"
              />
              <BrandWordmark variant="white" className="h-6 w-auto" />
              <span className="text-xs font-medium text-[#D2AC80]">
                {t("common.tagline")}
              </span>
            </Link>

            {isContactLoading ? (
              <div className="space-y-2 w-full max-w-xs pt-0.5">
                <LoadingSkeleton variant="dark" className="h-3.5 w-full" />
                <LoadingSkeleton variant="dark" className="h-3.5 w-4/5" />
              </div>
            ) : (
              <p className="text-xs sm:text-[13px] text-white/70 leading-[1.85] max-w-xs">
                {footerAbout}
              </p>
            )}
          </div>

          <div className="lg:col-span-3">
            <h3 className="text-base font-bold text-white mb-4 flex items-center gap-2.5">
              <span>{t("footer.importantLinks")}</span>
              <span
                aria-hidden="true"
                className="h-[2px] w-8 bg-brand-gold rounded-full"
              />
            </h3>
            <ul className="grid grid-cols-2 gap-x-6 gap-y-3 text-sm">
              {importantLinks.map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    className="inline-block text-white/80 hover:text-[#DFBA8E] rtl:hover:-translate-x-0.5 ltr:hover:translate-x-0.5 transition-all duration-200"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h3 className="text-base font-bold text-white mb-4 flex items-center gap-2.5">
              <span>{t("footer.contactUs")}</span>
              <span
                aria-hidden="true"
                className="h-[2px] w-8 bg-brand-gold rounded-full"
              />
            </h3>
            {isContactLoading ? (
              <div className="space-y-3.5 pt-0.5">
                <LoadingSkeleton variant="dark" className="h-4 w-36" />
                <LoadingSkeleton variant="dark" className="h-4 w-44" />
                <LoadingSkeleton variant="dark" className="h-4 w-52" />
                <LoadingSkeleton variant="dark" className="h-4 w-48" />
              </div>
            ) : (
              <ul className="space-y-3 text-sm text-white/80">
                <li>
                  <a
                    href={phoneHref}
                    className="inline-flex items-center gap-2.5 hover:text-[#DFBA8E] transition-colors duration-200"
                  >
                    <Phone className="w-4 h-4 text-[#C8A074] shrink-0" />
                    <span dir="ltr" className="font-medium">
                      {phone}
                    </span>
                  </a>
                </li>
                <li>
                  <a
                    href={emailHref}
                    className="inline-flex items-center gap-2.5 hover:text-[#DFBA8E] transition-colors duration-200"
                  >
                    <Mail className="w-4 h-4 text-[#C8A074] shrink-0" />
                    <span dir="ltr">{email}</span>
                  </a>
                </li>
                <li className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 text-[#C8A074] shrink-0 mt-0.5" />
                  <span>{addressText}</span>
                </li>
                <li className="flex items-start gap-2.5 text-xs sm:text-[13px] text-white/70">
                  <Clock className="w-4 h-4 text-[#C8A074] shrink-0 mt-0.5" />
                  <span>{hoursText}</span>
                </li>
              </ul>
            )}
          </div>

          <div className="lg:col-span-3">
            <h3 className="text-base font-bold text-white mb-4 flex items-center gap-2.5">
              <span>{t("footer.followUs")}</span>
              <span
                aria-hidden="true"
                className="h-[2px] w-8 bg-brand-gold rounded-full"
              />
            </h3>
            {isContactLoading ? (
              <div className="space-y-2 mb-4">
                <LoadingSkeleton variant="dark" className="h-3.5 w-full" />
                <LoadingSkeleton variant="dark" className="h-3.5 w-3/4" />
              </div>
            ) : (
              <p className="text-xs sm:text-[13px] text-white/70 leading-relaxed mb-4">
                {footerFollow}
              </p>
            )}
            <div className="flex flex-wrap items-center gap-2.5">
              {isSocialPending ? (
                [1, 2, 3].map((slot) => (
                  <LoadingSkeleton
                    key={slot}
                    variant="dark"
                    className="w-10 h-10 rounded-full"
                  />
                ))
              ) : (
                socialItems.map((item) => (
                  <a
                    key={item.label}
                    href={item.href}
                    target={
                      item.href.startsWith("mailto:") ? undefined : "_blank"
                    }
                    rel={
                      item.href.startsWith("mailto:")
                        ? undefined
                        : "noopener noreferrer"
                    }
                    aria-label={item.label}
                    title={item.label}
                    className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-white/[0.06] border border-[#C8A074]/35 text-[#DFBA8E] hover:bg-brand-gold hover:border-brand-gold hover:text-white hover:-translate-y-0.5 transition-all duration-200"
                  >
                    <SocialIcon type={item.icon} />
                  </a>
                ))
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-white/12 bg-[#061C19]/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-center text-xs text-white/70 text-center">
          <p className="flex flex-wrap items-center justify-center gap-1.5">
            <span>© {CURRENT_YEAR}</span>
            <BrandWordmark variant="white" className="h-3.5 w-auto" />
            <span>
              — {t("common.tagline")}. {t("footer.rightsReserved")}
            </span>
          </p>
        </div>
      </div>
    </footer>
  );
}
