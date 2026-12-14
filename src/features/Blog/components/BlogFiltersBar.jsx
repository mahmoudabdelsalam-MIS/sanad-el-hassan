import React from "react";
import { CalendarDays, Search, X } from "lucide-react";
import { useTranslation } from "../../../hooks/useTranslation";
import CustomSelect from "../../shared/select/CustomSelect";

export default function BlogFiltersBar({
  searchQuery,
  onSearchChange,
  sortBy,
  onSortChange,
}) {
  const { t } = useTranslation();

  const sortOptions = [
    { value: "newest", label: t("blog.sortNewest") },
    { value: "oldest", label: t("blog.sortOldest") },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-12 gap-3.5 items-center">
      {/* Search Input */}
      <div className="sm:col-span-8 lg:col-span-9 relative">
        <Search className="pointer-events-none absolute start-4 top-1/2 -translate-y-1/2 w-4 h-4 text-brand-gold" />
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder={t("blog.searchPlaceholder")}
          aria-label={t("blog.searchPlaceholder")}
          className="w-full rounded-full bg-brand-surface border border-brand-border ps-11 pe-10 py-2.5 text-sm text-brand-ink placeholder:text-[#7A8884] shadow-[0_4px_14px_-10px_rgba(11,53,46,0.12)] focus:outline-none focus:bg-white focus:border-brand-gold focus:ring-2 focus:ring-brand-gold/20 transition-all duration-200"
        />
        {searchQuery && (
          <button
            type="button"
            onClick={() => onSearchChange("")}
            aria-label={t("blog.clearSearch")}
            className="absolute end-3.5 top-1/2 -translate-y-1/2 p-0.5 rounded-full text-brand-muted hover:text-brand-green hover:bg-brand-sand transition-colors cursor-pointer"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        )}
      </div>

      {/* Custom Sort Dropdown: Newest / Oldest */}
      <div className="sm:col-span-4 lg:col-span-3">
        <CustomSelect
          options={sortOptions}
          value={sortBy}
          onChange={onSortChange}
          icon={CalendarDays}
          shape="pill"
          ariaLabel={t("blog.sortAria")}
        />
      </div>
    </div>
  );
}
