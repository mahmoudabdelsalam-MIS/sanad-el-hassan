import React from "react";
import {
  Briefcase,
  Building2,
  FilePenLine,
  Gavel,
  Handshake,
  Landmark,
  Scale,
  ShieldCheck,
} from "lucide-react";
import SectionHeading from "../../shared/heading/SectionHeading";
import ServiceCard from "../../shared/cards/ServiceCard";
import {
  FadeIn,
  StaggerContainer,
  StaggerItem,
} from "../../shared/motion/MotionPrimitives";

const FALLBACK_ICONS = [
  Scale,
  FilePenLine,
  Gavel,
  Building2,
  Briefcase,
  ShieldCheck,
  Landmark,
  Handshake,
];

export default function ServicesCategorySection({
  id,
  title,
  services = [],
  variant = "light",
}) {
  const servicesKey = services.map((service) => service.id).join("-");

  return (
    <section
      id={id}
      aria-label={title}
      className="w-full py-6 sm:py-8 scroll-mt-24"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <FadeIn>
          <SectionHeading
            title={title}
            lineWidth="w-14 sm:w-20"
            className="mb-6 sm:mb-7"
          />
        </FadeIn>

        <StaggerContainer
          key={servicesKey}
          stagger={0.07}
          className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4"
        >
          {services.map((service, index) => {
            const Icon =
              service.icon || FALLBACK_ICONS[index % FALLBACK_ICONS.length];

            return (
              <StaggerItem key={service.id} className="h-full">
                <ServiceCard
                  id={service.id}
                  icon={Icon}
                  image={service.image}
                  title={service.title}
                  description={service.description}
                  variant={variant}
                  to={`/services/${encodeURIComponent(service.id)}`}
                  className="h-full"
                />
              </StaggerItem>
            );
          })}
        </StaggerContainer>
      </div>
    </section>
  );
}
