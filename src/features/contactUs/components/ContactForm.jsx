import React, { useMemo } from "react";
import { Controller } from "react-hook-form";
import {
  AlertCircle,
  Briefcase,
  CheckCircle2,
  Mail,
  Pencil,
  Phone,
  Send,
  ShieldCheck,
  User,
} from "lucide-react";
import { useServiceGroups } from "../../../hooks/useServices";
import { useServiceRequestForm } from "../../../hooks/useServiceRequestForm";
import { useTranslation } from "../../../hooks/useTranslation";
import Button from "../../shared/button/Button";
import SectionHeading from "../../shared/heading/SectionHeading";
import CustomSelect from "../../shared/select/CustomSelect";

const INPUT_BASE =
  "w-full rounded-xl bg-brand-cream/75 border border-brand-border ps-10 pe-4 py-3 text-sm text-brand-ink placeholder:text-[#7A8884] focus:outline-none focus:bg-white focus:border-brand-gold focus:ring-2 focus:ring-brand-gold/20 transition-all duration-200";

export default function ContactForm({ className = "" }) {
  const { t } = useTranslation();
  const { data: serviceGroupsData } = useServiceGroups();

  const serviceOptions = useMemo(() => {
    const groups = Array.isArray(serviceGroupsData?.serviceGroups)
      ? serviceGroupsData.serviceGroups
      : [];

    const options = groups.flatMap((group) =>
      (group.services || []).map((service) => ({
        value: service.id,
        label: service.title,
      }))
    );

    if (options.length === 0) {
      return [{ value: "other", label: t("contact.otherServiceFallback") }];
    }

    return [...options, { value: "other", label: t("common.other") }];
  }, [serviceGroupsData, t]);

  const {
    register,
    control,
    onSubmit,
    isPending,
    isSuccess,
    isError,
    error,
    formState: { errors },
  } = useServiceRequestForm({
    includeApplicantType: false,
  });

  const errorMessage =
    error?.response?.data?.message || t("contact.errorFallback");

  return (
    <div
      className={`rounded-2xl bg-brand-surface border border-brand-border p-6 sm:p-8 shadow-[0_12px_32px_-16px_rgba(11,53,46,0.12)] flex flex-col justify-between ${className}`}
    >
      <div>
        <SectionHeading
          title={t("contact.formTitle")}
          lineWidth="w-14 sm:w-16"
          className="mb-6"
        />

        {isSuccess && (
          <div
            role="status"
            className="mb-5 flex items-center gap-3 rounded-xl bg-brand-green/10 border border-brand-green/25 px-4 py-3 text-sm font-medium text-brand-green"
          >
            <CheckCircle2 className="w-5 h-5 text-brand-green shrink-0" />
            <span>{t("contact.successMessage")}</span>
          </div>
        )}

        {isError && (
          <div
            role="alert"
            className="mb-5 flex items-center gap-3 rounded-xl bg-red-50 border border-red-200 px-4 py-3 text-sm font-medium text-red-700"
          >
            <AlertCircle className="w-5 h-5 shrink-0" />
            <span>{errorMessage}</span>
          </div>
        )}

        <form onSubmit={onSubmit} noValidate className="space-y-4">
          {/* Row 1: Full Name & Phone */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <div className="relative">
                <User className="pointer-events-none absolute start-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-brand-gold" />
                <input
                  type="text"
                  placeholder={t("contact.namePlaceholder")}
                  aria-label={t("contact.nameLabel")}
                  className={INPUT_BASE}
                  {...register("name", {
                    required: t("contact.nameRequired"),
                  })}
                />
              </div>
              {errors.name && (
                <p className="mt-1 text-xs text-red-700">
                  {errors.name.message}
                </p>
              )}
            </div>

            <div>
              <div className="relative">
                <Phone className="pointer-events-none absolute start-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-brand-gold" />
                <input
                  type="tel"
                  placeholder={t("contact.phonePlaceholder")}
                  aria-label={t("contact.phoneLabel")}
                  className={INPUT_BASE}
                  {...register("number", {
                    required: t("contact.phoneRequired"),
                  })}
                />
              </div>
              {errors.number && (
                <p className="mt-1 text-xs text-red-700">
                  {errors.number.message}
                </p>
              )}
            </div>
          </div>

          {/* Row 2: Custom Service Dropdown & Email */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <Controller
                name="serviceType"
                control={control}
                rules={{ required: t("contact.serviceRequired") }}
                render={({ field }) => (
                  <CustomSelect
                    options={serviceOptions}
                    value={field.value}
                    onChange={field.onChange}
                    placeholder={t("contact.servicePlaceholder")}
                    icon={Briefcase}
                    shape="box"
                    ariaLabel={t("contact.serviceLabel")}
                  />
                )}
              />
              {errors.serviceType && (
                <p className="mt-1 text-xs text-red-700">
                  {errors.serviceType.message}
                </p>
              )}
            </div>

            <div>
              <div className="relative">
                <Mail className="pointer-events-none absolute start-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-brand-gold" />
                <input
                  type="email"
                  placeholder={t("contact.emailPlaceholder")}
                  aria-label={t("contact.emailPlaceholder")}
                  className={INPUT_BASE}
                  {...register("email", {
                    pattern: {
                      value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                      message: t("contact.emailInvalid"),
                    },
                  })}
                />
              </div>
              {errors.email && (
                <p className="mt-1 text-xs text-red-700">
                  {errors.email.message}
                </p>
              )}
            </div>
          </div>

          {/* Row 3: Message Textarea */}
          <div>
            <div className="relative">
              <Pencil className="pointer-events-none absolute start-3.5 top-3.5 w-4 h-4 text-brand-gold" />
              <textarea
                rows={5}
                placeholder={t("contact.detailsPlaceholder")}
                aria-label={t("contact.detailsPlaceholder")}
                className={`${INPUT_BASE} resize-none`}
                {...register("nb", {
                  required: t("contact.detailsRequired"),
                })}
              />
            </div>
            {errors.nb && (
              <p className="mt-1 text-xs text-red-700">{errors.nb.message}</p>
            )}
          </div>

          {/* Bottom Row: Privacy Note & Submit Button */}
          <div className="pt-2 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div className="flex items-center gap-2.5 text-xs text-brand-muted">
              <ShieldCheck className="w-5 h-5 text-brand-gold shrink-0 stroke-[1.7]" />
              <span className="leading-snug">{t("contact.privacyNote")}</span>
            </div>

            <Button
              type="submit"
              variant="primary"
              size="lg"
              icon={Send}
              disabled={isPending}
              className="sm:min-w-[165px] shrink-0 disabled:opacity-60"
            >
              {isPending ? t("contact.submitting") : t("contact.submit")}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
