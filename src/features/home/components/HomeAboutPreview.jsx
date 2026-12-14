import React from "react";
import { blogContract } from "../../../assets/assets";
import { useTranslation } from "../../../hooks/useTranslation";
import { resolveMediaUrl } from "../../../lib/mediaUrl";
import EditorialSplitSection from "../../shared/editorial/EditorialSplitSection";

export default function HomeAboutPreview({ aboutCompany, isLoading = false }) {
  const { t } = useTranslation();
  const image = resolveMediaUrl(aboutCompany?.image) || blogContract;

  return (
    <EditorialSplitSection
      title={t("home.aboutTitle")}
      descriptionHtml={aboutCompany?.description}
      description={t("home.aboutFallback")}
      image={image}
      imageAlt={`${t("common.brandName")} — ${t("common.tagline")}`}
      linkLabel={t("common.moreDetails")}
      linkTo="/aboutUs"
      backgroundClass="bg-brand-cream"
      isLoading={isLoading}
    />
  );
}
