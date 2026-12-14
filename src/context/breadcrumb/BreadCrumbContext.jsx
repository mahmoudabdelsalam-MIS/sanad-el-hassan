import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import { useLocation } from "react-router-dom";
import { useTranslation } from "../../hooks/useTranslation";

const BreadCrumbContext = createContext(null);

export function BreadCrumbProvider({ children }) {
  const { t } = useTranslation();
  const location = useLocation();
  const [customBreadcrumbs, setCustomBreadcrumbs] = useState(null);

  const routeLabels = useMemo(
    () => ({
      aboutUs: t("nav.aboutUs"),
      services: t("nav.services"),
      blog: t("nav.blog"),
      contactUs: t("nav.contactUs"),
      orderService: t("nav.orderService"),
    }),
    [t]
  );

  // Reset custom overrides automatically on route navigation
  useEffect(() => {
    setCustomBreadcrumbs(null);
  }, [location.pathname]);

  const setBreadcrumbs = useCallback((items) => {
    setCustomBreadcrumbs(items);
  }, []);

  const resetBreadcrumbs = useCallback(() => {
    setCustomBreadcrumbs(null);
  }, []);

  const breadcrumbs = useMemo(() => {
    if (customBreadcrumbs) {
      return customBreadcrumbs;
    }

    const segments = location.pathname.split("/").filter(Boolean);
    if (segments.length === 0) {
      return [];
    }

    const items = [{ label: t("nav.home"), to: "/" }];
    let currentPath = "";

    segments.forEach((segment, index) => {
      currentPath += `/${segment}`;
      const isLast = index === segments.length - 1;
      const label = routeLabels[segment] ?? decodeURIComponent(segment);

      items.push({
        label,
        to: isLast ? undefined : currentPath,
      });
    });

    return items;
  }, [location.pathname, customBreadcrumbs, routeLabels, t]);

  const value = useMemo(
    () => ({
      breadcrumbs,
      setBreadcrumbs,
      resetBreadcrumbs,
    }),
    [breadcrumbs, setBreadcrumbs, resetBreadcrumbs]
  );

  return (
    <BreadCrumbContext.Provider value={value}>
      {children}
    </BreadCrumbContext.Provider>
  );
}

export function useBreadCrumb() {
  const context = useContext(BreadCrumbContext);
  if (!context) {
    throw new Error("useBreadCrumb must be used within a BreadCrumbProvider");
  }
  return context;
}

export default BreadCrumbContext;
