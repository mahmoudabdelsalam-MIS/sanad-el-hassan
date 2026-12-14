import React from "react";
import { useTranslation } from "../../../hooks/useTranslation";
import PageHero from "../../shared/hero/PageHero";

export default function AboutHero() {
  const { t } = useTranslation();

  return (
    <PageHero
      eyebrow={t("about.heroEyebrow")}
      title={t("about.heroTitle")}
      subtitle={t("about.heroSubtitle")}
    />
  );
}
