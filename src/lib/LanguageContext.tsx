"use client";

import {
  createContext,
  useContext,
  useCallback,
  useEffect,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import type { Locale } from "@/lib/types";

interface LanguageContextType {
  locale: Locale;
  setLocale: (l: Locale) => void;
}

const VALID_LOCALES: Locale[] = ["en", "hi", "mr", "gu"];
const LOCALE_EVENT = "tpm-locale-change";

const LanguageContext = createContext<LanguageContextType>({
  locale: "en",
  setLocale: () => {},
});

function subscribe(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener(LOCALE_EVENT, callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(LOCALE_EVENT, callback);
  };
}

function getSnapshot(): Locale {
  if (typeof window === "undefined") return "en";
  const saved = window.localStorage.getItem("tpm-locale") as Locale | null;
  return saved && VALID_LOCALES.includes(saved) ? saved : "en";
}

function getServerSnapshot(): Locale {
  return "en";
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const locale = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  useEffect(() => {
    if (typeof document !== "undefined") {
      document.documentElement.lang = locale;
    }
  }, [locale]);

  const setLocale = useCallback((l: Locale) => {
    if (typeof window !== "undefined") {
      window.localStorage.setItem("tpm-locale", l);
      document.documentElement.lang = l;
      window.dispatchEvent(new Event(LOCALE_EVENT));
    }
  }, []);

  return (
    <LanguageContext.Provider value={{ locale, setLocale }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLocale() {
  return useContext(LanguageContext);
}
