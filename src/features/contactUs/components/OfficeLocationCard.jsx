import React from "react";
import { Map, MapPin } from "lucide-react";
import { useTranslation } from "../../../hooks/useTranslation";

const DEFAULT_LAT = 24.7065;
const DEFAULT_LNG = 46.683;

export default function OfficeLocationCard({
  addressLines = [],
  lat,
  long,
  className = "",
}) {
  const { t } = useTranslation();
  const parsedLat = Number(lat);
  const parsedLng = Number(long);
  const hasCoords =
    lat !== null &&
    lat !== "" &&
    lat !== undefined &&
    long !== null &&
    long !== "" &&
    long !== undefined &&
    Number.isFinite(parsedLat) &&
    Number.isFinite(parsedLng) &&
    parsedLat !== 0 &&
    parsedLng !== 0;

  const finalLat = hasCoords ? parsedLat : DEFAULT_LAT;
  const finalLng = hasCoords ? parsedLng : DEFAULT_LNG;

  const deltaLat = 0.0115;
  const deltaLng = 0.015;
  const bbox = `${(finalLng - deltaLng).toFixed(4)}%2C${(finalLat - deltaLat).toFixed(4)}%2C${(finalLng + deltaLng).toFixed(4)}%2C${(finalLat + deltaLat).toFixed(4)}`;

  const mapEmbedUrl = `https://www.openstreetmap.org/export/embed.html?bbox=${bbox}&layer=mapnik&marker=${finalLat}%2C${finalLng}`;
  const mapLink = hasCoords
    ? `https://www.google.com/maps/search/?api=1&query=${finalLat},${finalLng}`
    : "https://www.google.com/maps/search/?api=1&query=King+Fahd+Rd,+Al+Olaya,+Riyadh,+Saudi+Arabia";

  const lines =
    Array.isArray(addressLines) && addressLines.length > 0
      ? addressLines
      : t("common.addressLinesFallback");

  return (
    <article
      aria-label={t("contact.officeLocation")}
      className={`rounded-2xl bg-brand-surface border border-brand-border p-5 sm:p-6 shadow-[0_10px_28px_-16px_rgba(11,53,46,0.12)] flex flex-col justify-between ${className}`}
    >
      <div className="grid grid-cols-1 sm:grid-cols-12 gap-5 items-stretch h-full">
        <div className="sm:col-span-5 flex flex-col justify-between gap-5">
          <div>
            <div className="flex items-center gap-2 mb-3.5">
              <MapPin className="w-5 h-5 text-brand-gold shrink-0 stroke-[1.8]" />
              <h3 className="text-lg sm:text-xl font-bold text-brand-green">
                {t("contact.officeLocation")}
              </h3>
            </div>

            <address className="not-italic space-y-1.5 text-sm text-[#3F504C] leading-relaxed">
              {lines.map((line, index) => (
                <p
                  key={`${line}-${index}`}
                  className={index === 0 ? "font-semibold text-brand-ink" : ""}
                >
                  {line}
                </p>
              ))}
            </address>
          </div>

          <a
            href={mapLink}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center justify-center gap-2 w-full px-4 py-2.5 rounded-xl bg-brand-cream border border-brand-border text-xs sm:text-sm font-semibold text-brand-green hover:bg-brand-sand hover:border-brand-gold/55 hover:text-brand-gold transition-all duration-300"
          >
            <Map className="w-4 h-4 text-brand-gold transition-transform duration-300 group-hover:scale-110" />
            <span>{t("contact.viewOnMap")}</span>
          </a>
        </div>

        <div className="sm:col-span-7 relative min-h-[210px] sm:min-h-[235px] rounded-xl overflow-hidden border border-brand-border bg-[#EFEAE2]">
          <iframe
            title="موقع مكتب سند الحسّان"
            src={mapEmbedUrl}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="w-full h-full min-h-[210px] sm:min-h-[235px] border-0 sepia-[0.28] saturate-[0.75] contrast-[0.96] brightness-[1.03]"
          />

          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-brand-green/10 rounded-xl"
          />
        </div>
      </div>
    </article>
  );
}
