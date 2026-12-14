import React from "react";
import { heroBg } from "../../../assets/assets";
import { useTranslation } from "../../../hooks/useTranslation";
import { resolveMediaUrl } from "../../../lib/mediaUrl";
import EditorialSplitSection from "../../shared/editorial/EditorialSplitSection";

export default function HomeAchievementsPreview({
  achievement,
  isLoading = false,
}) {
  const { t } = useTranslation();
  const image = resolveMediaUrl(achievement?.image) || heroBg;
  const title =
    achievement?.title?.trim() || t("home.achievementsTitleFallback");

  const apiCapsules = [
    achievement?.capsuleOne,
    achievement?.capsuleTwo,
    achievement?.capsuleThree,
  ].filter((item) => typeof item === "string" && item.trim());

  const highlights =
    apiCapsules.length > 0
      ? apiCapsules
      : t("home.achievementsHighlightsFallback");

  return (
    <EditorialSplitSection
      title={title}
      subtitle={
        achievement?.description
          ? undefined
          : t("home.achievementsSubtitleFallback")
      }
      descriptionHtml={achievement?.description}
      description={t("home.achievementsDescriptionFallback")}
      image={image}
      imageAlt={title}
      highlights={highlights}
      linkLabel={t("common.moreDetails")}
      linkTo="/aboutUs"
      backgroundClass="bg-brand-cream"
      isLoading={isLoading}
    />
  );
}
