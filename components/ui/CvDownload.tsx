"use client";

import clsx from "clsx";
import { LuDownload } from "react-icons/lu";
import { profile } from "@/lib/data";
import { locales } from "@/lib/i18n/types";
import { useLanguage } from "@/context/language-context";

/** Botão de currículo com as duas versões (PT e EN) sempre à mão. */
export default function CvDownload({ className }: { className?: string }) {
  const { t, locale } = useLanguage();

  return (
    <div
      role="group"
      aria-label={t.cv.label}
      className={clsx(
        "inline-flex items-center justify-center gap-1 rounded-full border border-white/10 bg-white/[0.03] py-1 pl-5 pr-1.5 text-sm font-medium text-zinc-200",
        className
      )}
    >
      <LuDownload aria-hidden className="text-zinc-400" />
      <span className="ml-1 mr-2 whitespace-nowrap">{t.cv.label}</span>
      {locales.map((lang) => (
        <a
          key={lang}
          href={profile.cv[lang]}
          download
          aria-label={`${t.cv.label}: ${t.cv[lang]}`}
          title={t.cv[lang]}
          className={clsx(
            "rounded-full px-3 py-2 text-xs font-semibold uppercase transition-colors duration-300",
            lang === locale ? "bg-white text-ink-950 hover:bg-zinc-200" : "text-zinc-300 hover:bg-white/10 hover:text-white"
          )}
        >
          {lang}
        </a>
      ))}
    </div>
  );
}
