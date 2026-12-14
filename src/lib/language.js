import { useSyncExternalStore } from "react";

const langStorageKey = "sanad_lang";
const supportedLangs = ["ar", "en"];
export const defaultLang = "ar";

const listeners = new Set();

function notifyListeners() {
  listeners.forEach((listener) => listener());
}

function subscribeLang(listener) {
  listeners.add(listener);

  if (typeof window !== "undefined") {
    const handleStorage = (event) => {
      if (event.key === langStorageKey) {
        applyDocumentLang(getLang());
        listener();
      }
    };
    window.addEventListener("storage", handleStorage);
    return () => {
      listeners.delete(listener);
      window.removeEventListener("storage", handleStorage);
    };
  }

  return () => {
    listeners.delete(listener);
  };
}

export function applyDocumentLang(lang) {
  if (typeof document === "undefined") {
    return;
  }

  const safeLang = supportedLangs.includes(String(lang).toLowerCase())
    ? String(lang).toLowerCase()
    : defaultLang;

  document.documentElement.lang = safeLang;
  document.documentElement.dir = safeLang === "en" ? "ltr" : "rtl";
}

export function getLang() {
  if (typeof window === "undefined") {
    return defaultLang;
  }

  const stored = window.localStorage.getItem(langStorageKey)?.toLowerCase();
  if (stored && supportedLangs.includes(stored)) {
    return stored;
  }

  const htmlLang = document.documentElement.lang?.toLowerCase();
  if (htmlLang && supportedLangs.includes(htmlLang)) {
    return htmlLang;
  }

  return defaultLang;
}

export function setLang(lang) {
  const normalized = String(lang || defaultLang).toLowerCase();
  const safeLang = supportedLangs.includes(normalized)
    ? normalized
    : defaultLang;

  if (typeof window !== "undefined") {
    window.localStorage.setItem(langStorageKey, safeLang);
  }

  applyDocumentLang(safeLang);
  notifyListeners();

  return safeLang;
}

export function useLang() {
  return useSyncExternalStore(subscribeLang, getLang, () => defaultLang);
}
