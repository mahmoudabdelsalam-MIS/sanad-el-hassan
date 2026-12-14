import React from "react";
import { Clock, Mail, Phone } from "lucide-react";
import { useCallUs } from "../../hooks/useContact";
import { useTranslation } from "../../hooks/useTranslation";
import SITE_INFO from "../../lib/siteInfo";
import PageHero from "../shared/hero/PageHero";
import LoadingSkeleton from "../shared/loader/LoadingSkeleton";
import { FadeIn, StaggerContainer, StaggerItem } from "../shared/motion/MotionPrimitives";
import ContactInfoCard from "./components/ContactInfoCard";
import OfficeLocationCard from "./components/OfficeLocationCard";
import ContactForm from "./components/ContactForm";

export default function ContactUs() {
  const { t, lang } = useTranslation();
  const { data, isPending } = useCallUs();
  const callUs = data?.CallUs;

  const phone = callUs?.phone?.trim() || SITE_INFO.phoneDisplay;
  const email = callUs?.email?.trim() || SITE_INFO.email;

  const workDays =
    (lang === "en"
      ? callUs?.en_workDays || callUs?.workDays
      : callUs?.workDays || callUs?.en_workDays
    )?.trim() || "";
  const workHours =
    (lang === "en"
      ? callUs?.en_workHours || callUs?.workHours
      : callUs?.workHours || callUs?.en_workHours
    )?.trim() || "";
  const hoursLines =
    workDays || workHours
      ? [workDays, workHours].filter(Boolean)
      : t("common.workHoursFallback");

  const rawAddress =
    lang === "en"
      ? callUs?.address?.trim() || callUs?.ar_address?.trim()
      : callUs?.ar_address?.trim() || callUs?.address?.trim();
  const addressLines = rawAddress
    ? rawAddress
        .split("\n")
        .map((line) => line.trim())
        .filter(Boolean)
    : [];

  const contactCards = [
    {
      id: "phone",
      icon: Phone,
      title: t("contact.callUs"),
      lines: [phone],
      href: `tel:${phone.replace(/\s+/g, "")}`,
      dir: "ltr",
    },
    {
      id: "email",
      icon: Mail,
      title: t("contact.emailUs"),
      lines: [email],
      href: `mailto:${email}`,
      dir: "ltr",
    },
    {
      id: "hours",
      icon: Clock,
      title: t("contact.workingHours"),
      lines: hoursLines,
      dir: lang === "en" ? "ltr" : "rtl",
    },
  ];

  return (
    <div className="w-full bg-brand-cream">
      <PageHero
        eyebrow={t("contact.heroEyebrow")}
        title={t("contact.heroTitle")}
        subtitle={t("contact.heroSubtitle")}
      />

      <section
        aria-label="معلومات التواصل ونموذج المراسلة"
        className="w-full py-10 sm:py-14"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            <div className="lg:col-span-6 flex flex-col gap-5">
              {isPending ? (
                <>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    {[1, 2, 3].map((slot) => (
                      <div
                        key={slot}
                        className="rounded-2xl bg-brand-surface border border-brand-border p-5 flex flex-col items-center space-y-3"
                      >
                        <LoadingSkeleton className="w-11 h-11 rounded-xl" />
                        <LoadingSkeleton className="h-4 w-20" />
                        <LoadingSkeleton className="h-3.5 w-28" />
                      </div>
                    ))}
                  </div>
                  <div className="flex-1 rounded-2xl bg-brand-surface border border-brand-border p-6 space-y-4">
                    <LoadingSkeleton className="h-6 w-36" />
                    <LoadingSkeleton className="h-4 w-3/4" />
                    <LoadingSkeleton className="h-48 w-full rounded-xl" />
                  </div>
                </>
              ) : (
                <>
                  <StaggerContainer
                    stagger={0.08}
                    className="grid grid-cols-1 sm:grid-cols-3 gap-4"
                  >
                    {contactCards.map((card) => (
                      <StaggerItem key={card.id} className="h-full">
                        <ContactInfoCard
                          icon={card.icon}
                          title={card.title}
                          lines={card.lines}
                          href={card.href}
                          dir={card.dir}
                          className="h-full"
                        />
                      </StaggerItem>
                    ))}
                  </StaggerContainer>

                  <FadeIn delay={0.18} className="flex-1 flex">
                    <OfficeLocationCard
                      addressLines={addressLines}
                      lat={callUs?.lat}
                      long={callUs?.long}
                      className="w-full flex-1"
                    />
                  </FadeIn>
                </>
              )}
            </div>

            <FadeIn direction="left" delay={0.12} className="lg:col-span-6 flex">
              <ContactForm className="w-full h-full" />
            </FadeIn>
          </div>
        </div>
      </section>
    </div>
  );
}
