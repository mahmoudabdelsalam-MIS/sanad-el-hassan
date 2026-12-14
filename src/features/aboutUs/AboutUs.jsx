import React from "react";
import { useAboutPage } from "../../hooks/useAbout";
import AboutHero from "./components/AboutHero";
import AboutOverview from "./components/AboutOverview";
import VisionMissionValues from "./components/VisionMissionValues";
import WhySanadSection from "./components/WhySanadSection";

export default function AboutUs() {
  const { data, isPending } = useAboutPage();

  return (
    <div className="w-full bg-brand-cream">
      <AboutHero />
      <AboutOverview aboutUs={data?.aboutUs} isLoading={isPending} />
      <VisionMissionValues
        vision={data?.vision}
        mission={data?.history}
        rateUs={data?.rateUs}
        isLoading={isPending}
      />
      <WhySanadSection
        whySanad={data?.whySanad}
        aboutUs={data?.aboutUs}
        isLoading={isPending}
      />
    </div>
  );
}
