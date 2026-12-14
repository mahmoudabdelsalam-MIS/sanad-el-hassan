import { useCallback } from "react";
import { useLang } from "../lib/language";
import ar from "../locales/ar";
import en from "../locales/en";

const dictionaries = { ar, en };

function getNestedValue(obj, path) {
  return path.split(".").reduce((acc, part) => acc?.[part], obj);
}

export function useTranslation() {
  const lang = useLang();
  const currentDict = dictionaries[lang] || ar;

  const t = useCallback(
    (key, params) => {
      const value = getNestedValue(currentDict, key) ?? getNestedValue(ar, key);

      if (typeof value !== "string" || !params) {
        return value;
      }

      return Object.entries(params).reduce(
        (result, [paramKey, paramValue]) =>
          result.replace(new RegExp(`\\{${paramKey}\\}`, "g"), String(paramValue)),
        value
      );
    },
    [currentDict]
  );

  return { t, lang, isEn: lang === "en" };
}

export default useTranslation;
