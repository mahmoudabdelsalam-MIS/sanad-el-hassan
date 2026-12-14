import React, { useEffect, useMemo, useRef, useState } from "react";
import { Controller } from "react-hook-form";
import {
  AlertCircle,
  Briefcase,
  CheckCircle2,
  Mail,
  MapPin,
  Paperclip,
  Pencil,
  Phone,
  Send,
  User,
  X,
} from "lucide-react";
import { useServiceGroups } from "../../../hooks/useServices";
import { useServiceRequestForm } from "../../../hooks/useServiceRequestForm";
import { useTranslation } from "../../../hooks/useTranslation";
import Button from "../../shared/button/Button";
import SectionHeading from "../../shared/heading/SectionHeading";
import CustomSelect from "../../shared/select/CustomSelect";

const CITY_OPTIONS = [
  "الرياض",
  "جدة",
  "الدمام",
  "الخبر",
  "مكة المكرمة",
  "المدينة المنورة",
  "أبها",
  "تبوك",
  "القصيم",
  "الأحساء",
  "أخرى",
];

const maxFiles = 5;
const maxFileSizeBytes = 10 * 1024 * 1024; // 10 MB

const LABEL_CLASS =
  "block text-xs sm:text-[13px] font-bold text-brand-green mb-2";

const INPUT_CLASS =
  "w-full rounded-xl bg-brand-cream/75 border border-brand-border ps-10 pe-4 py-3 text-sm text-brand-ink placeholder:text-[#7A8884] focus:outline-none focus:bg-white focus:border-brand-gold focus:ring-2 focus:ring-brand-gold/20 transition-all duration-200";

export default function OrderServiceForm({
  initialServiceId = "",
  cities = [],
}) {
  const { t } = useTranslation();
  const { data: serviceGroupsData } = useServiceGroups();
  const [fileError, setFileError] = useState("");
  const fileInputRef = useRef(null);

  const applicantTypes = useMemo(
    () => [
      { value: "individual", label: t("orderService.individual") },
      { value: "company", label: t("orderService.company") },
    ],
    [t]
  );

  const cityOptions = useMemo(() => {
    const apiCities = Array.isArray(cities)
      ? cities
          .filter((item) => item?.value && item?.label)
          .map((item) => ({
            value: item.value,
            label: item.label,
          }))
      : [];

    if (apiCities.length > 0) {
      return apiCities;
    }

    return CITY_OPTIONS.map((city) => ({ value: city, label: city }));
  }, [cities]);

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
    watch,
    setValue,
    onSubmit,
    isPending,
    isSuccess,
    isError,
    data: responseData,
    error,
    formState: { errors },
  } = useServiceRequestForm({
    defaultValues: {
      serviceType: initialServiceId,
    },
    includeApplicantType: true,
    onSuccess: () => {
      setFileError("");
    },
  });

  // Sync URL ?serviceId= once service options arrive
  useEffect(() => {
    if (!initialServiceId) return;
    const matched = serviceOptions.find(
      (opt) => opt.value === initialServiceId || opt.label === initialServiceId
    );
    if (matched) {
      setValue("serviceType", matched.value);
    }
  }, [initialServiceId, serviceOptions, setValue]);

  const applicantType = watch("applicant_type");
  const attachedFiles = watch("attachments") || [];

  const handleFileChange = (event) => {
    const pickedFiles = Array.from(event.target.files || []);
    setFileError("");

    const validFiles = [];
    for (const file of pickedFiles) {
      if (file.size > maxFileSizeBytes) {
        setFileError(t("orderService.fileTooLarge", { name: file.name }));
        continue;
      }
      validFiles.push(file);
    }

    const combined = [...attachedFiles, ...validFiles];
    if (combined.length > maxFiles) {
      setFileError(t("orderService.maxFilesError"));
    }

    setValue("attachments", combined.slice(0, maxFiles));
    event.target.value = "";
  };

  const handleRemoveFile = (indexToRemove) => {
    const next = attachedFiles.filter((_, idx) => idx !== indexToRemove);
    setValue("attachments", next);
    setFileError("");
  };

  const errorMessage =
    error?.response?.data?.message || t("contact.errorFallback");

  const requestRef = responseData?.data?.id
    ? String(responseData.data.id).slice(0, 8).toUpperCase()
    : "";

  return (
    <div className="rounded-2xl bg-brand-surface border border-brand-border p-5 sm:p-8 shadow-[0_12px_32px_-16px_rgba(11,53,46,0.12)]">
      <SectionHeading
        title={t("orderService.formTitle")}
        lineWidth="w-12 sm:w-16"
        className="mb-6"
      />

      {isSuccess && (
        <div
          role="status"
          className="mb-6 flex items-start gap-3 rounded-xl bg-brand-green/10 border border-brand-green/25 px-4 py-3.5 text-sm text-brand-green"
        >
          <CheckCircle2 className="w-5 h-5 text-brand-green shrink-0 mt-0.5" />
          <div className="space-y-0.5">
            <p className="font-bold">
              {t("orderService.successTitle")}
              {requestRef ? (
                <>
                  {" "}
                  ({t("orderService.referenceLabel")}{" "}
                  <span dir="ltr">#{requestRef}</span>)
                </>
              ) : null}
            </p>
            <p className="text-xs sm:text-sm text-[#354642]">
              {t("orderService.successSubtitle")}
            </p>
          </div>
        </div>
      )}

      {isError && (
        <div
          role="alert"
          className="mb-6 flex items-center gap-3 rounded-xl bg-red-50 border border-red-200 px-4 py-3.5 text-sm font-medium text-red-700"
        >
          <AlertCircle className="w-5 h-5 shrink-0" />
          <span>{errorMessage}</span>
        </div>
      )}

      <form onSubmit={onSubmit} noValidate className="space-y-5">
        {/* Row 1: Service Type & Applicant Type */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div>
            <label className={LABEL_CLASS}>
              {t("orderService.serviceTypeLabel")}{" "}
              <span className="text-brand-gold">*</span>
            </label>
            <Controller
              name="serviceType"
              control={control}
              rules={{ required: t("contact.serviceRequired") }}
              render={({ field }) => (
                <CustomSelect
                  options={serviceOptions}
                  value={field.value}
                  onChange={field.onChange}
                  placeholder={t("orderService.serviceTypePlaceholder")}
                  icon={Briefcase}
                  shape="box"
                  ariaLabel={t("orderService.serviceTypeLabel")}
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
            <span className={LABEL_CLASS}>
              {t("orderService.applicantTypeLabel")}{" "}
              <span className="text-brand-gold">*</span>
            </span>
            <div className="grid grid-cols-2 gap-3">
              {applicantTypes.map((type) => {
                const isSelected = applicantType === type.value;
                return (
                  <label
                    key={type.value}
                    className={`flex items-center gap-2.5 rounded-xl border px-3.5 py-3 text-sm font-semibold transition-all duration-200 cursor-pointer select-none ${
                      isSelected
                        ? "bg-white border-brand-gold text-brand-green shadow-[0_4px_12px_-6px_rgba(166,124,82,0.3)]"
                        : "bg-brand-cream/75 border-brand-border text-[#4A5B57] hover:bg-white hover:border-brand-gold/50"
                    }`}
                  >
                    <input
                      type="radio"
                      value={type.value}
                      className="sr-only"
                      {...register("applicant_type")}
                    />
                    <span
                      className={`inline-flex items-center justify-center w-4 h-4 rounded-full border-2 shrink-0 transition-colors ${
                        isSelected ? "border-brand-gold" : "border-[#9AA7A3]"
                      }`}
                    >
                      {isSelected && (
                        <span className="w-2 h-2 rounded-full bg-brand-gold" />
                      )}
                    </span>
                    <span className="truncate">{type.label}</span>
                  </label>
                );
              })}
            </div>
          </div>
        </div>

        {/* Row 2: Full Name & Phone */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div>
            <label htmlFor="order-name" className={LABEL_CLASS}>
              {applicantType === "company"
                ? t("orderService.companyNameLabel")
                : t("contact.nameLabel")}{" "}
              <span className="text-brand-gold">*</span>
            </label>
            <div className="relative">
              <User className="pointer-events-none absolute start-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-brand-gold" />
              <input
                id="order-name"
                type="text"
                placeholder={
                  applicantType === "company"
                    ? t("orderService.companyNamePlaceholder")
                    : t("orderService.fullNamePlaceholder")
                }
                className={INPUT_CLASS}
                {...register("name", {
                  required: t("contact.nameRequired"),
                })}
              />
            </div>
            {errors.name && (
              <p className="mt-1 text-xs text-red-700">{errors.name.message}</p>
            )}
          </div>

          <div>
            <label htmlFor="order-number" className={LABEL_CLASS}>
              {t("contact.phoneLabel")}{" "}
              <span className="text-brand-gold">*</span>
            </label>
            <div className="relative">
              <Phone className="pointer-events-none absolute start-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-brand-gold" />
              <input
                id="order-number"
                type="tel"
                placeholder="05XXXXXXXX"
                className={INPUT_CLASS}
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

        {/* Row 3: Email & City */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div>
            <label htmlFor="order-email" className={LABEL_CLASS}>
              {t("contact.emailPlaceholder")}
            </label>
            <div className="relative">
              <Mail className="pointer-events-none absolute start-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-brand-gold" />
              <input
                id="order-email"
                type="email"
                placeholder="example@domain.com"
                className={INPUT_CLASS}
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

          <div>
            <label className={LABEL_CLASS}>{t("orderService.cityLabel")}</label>
            <Controller
              name="city"
              control={control}
              render={({ field }) => (
                <CustomSelect
                  options={cityOptions}
                  value={field.value}
                  onChange={field.onChange}
                  placeholder={t("orderService.cityPlaceholder")}
                  icon={MapPin}
                  shape="box"
                  ariaLabel={t("orderService.cityLabel")}
                />
              )}
            />
          </div>
        </div>

        {/* Row 4: Request Details */}
        <div>
          <label htmlFor="order-nb" className={LABEL_CLASS}>
            {t("orderService.detailsLabel")}{" "}
            <span className="text-brand-gold">*</span>
          </label>
          <div className="relative">
            <Pencil className="pointer-events-none absolute start-3.5 top-3.5 w-4 h-4 text-brand-gold" />
            <textarea
              id="order-nb"
              rows={4}
              placeholder={t("orderService.detailsPlaceholder")}
              className={`${INPUT_CLASS} resize-none`}
              {...register("nb", {
                required: t("orderService.detailsRequired"),
              })}
            />
          </div>
          {errors.nb && (
            <p className="mt-1 text-xs text-red-700">{errors.nb.message}</p>
          )}
        </div>

        {/* Row 5: Optional Document Attachment + Submit Button */}
        <div className="pt-2 space-y-3">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div className="flex flex-wrap items-center gap-3">
              <input
                ref={fileInputRef}
                type="file"
                multiple
                accept=".pdf,.jpg,.jpeg,.png"
                onChange={handleFileChange}
                className="sr-only"
              />
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-brand-cream border border-brand-border text-xs sm:text-sm font-semibold text-brand-green hover:bg-brand-sand hover:border-brand-gold/55 hover:text-brand-gold transition-all duration-200 cursor-pointer"
              >
                <Paperclip className="w-4 h-4 text-brand-gold shrink-0" />
                <span>{t("orderService.attachFiles")}</span>
              </button>
              <span className="text-[11px] sm:text-xs text-brand-muted">
                {t("orderService.attachHint")}
              </span>
            </div>

            <Button
              type="submit"
              variant="primary"
              size="lg"
              icon={Send}
              disabled={isPending}
              className="w-full sm:w-auto sm:min-w-[180px] disabled:opacity-60"
            >
              {isPending ? t("contact.submitting") : t("contact.submit")}
            </Button>
          </div>

          {fileError && (
            <p className="text-xs font-medium text-red-700">{fileError}</p>
          )}

          {attachedFiles.length > 0 && (
            <div className="flex flex-wrap gap-2 pt-1">
              {attachedFiles.map((file, idx) => (
                <span
                  key={`${file.name}-${idx}`}
                  className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-brand-sand/85 border border-brand-border text-xs font-medium text-brand-green"
                >
                  <Paperclip className="w-3.5 h-3.5 text-brand-gold shrink-0" />
                  <span className="max-w-[180px] truncate">{file.name}</span>
                  <button
                    type="button"
                    onClick={() => handleRemoveFile(idx)}
                    aria-label={file.name}
                    className="text-brand-muted hover:text-red-700 transition-colors cursor-pointer"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                </span>
              ))}
            </div>
          )}
        </div>
      </form>
    </div>
  );
}
