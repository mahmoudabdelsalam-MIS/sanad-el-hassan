import React from "react";
import { useHomePage } from "../../hooks/useHome";
import HeroSection from "./components/HeroSection";
import HomeAboutPreview from "./components/HomeAboutPreview";
import HomeServicesPreview from "./components/HomeServicesPreview";
import HomeAchievementsPreview from "./components/HomeAchievementsPreview";
import HomeCtaBanner from "./components/HomeCtaBanner";

export default function Home() {
  const { data, isPending } = useHomePage();

  return (
    <div className="w-full bg-brand-cream">
      <HeroSection
        banner={data?.banner}
        highlights={data?.highlights}
        isLoading={isPending}
      />
      <HomeAboutPreview
        aboutCompany={data?.aboutCompany}
        isLoading={isPending}
      />
      <HomeServicesPreview
        serviceGroups={data?.serviceGroups}
        isLoading={isPending}
      />
      <HomeAchievementsPreview
        achievement={data?.achievement}
        isLoading={isPending}
      />
      <HomeCtaBanner
        banner={data?.banner}
        aboutCompany={data?.aboutCompany}
        isLoading={isPending}
      />
    </div>
  );
}
