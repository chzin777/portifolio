"use client";

import clsx from "clsx";
import { LuDownload } from "react-icons/lu";
import { profile } from "@/lib/data";
import { useLanguage } from "@/context/language-context";

/** O botão baixa o currículo no idioma do site; o link ao lado baixa a versão no outro idioma. */
export default function CvDownload({ className }: { className?: string }) {
  const { t, locale } = useLanguage();
  const other = locale === "pt" ? "en" : "pt";

  return (
    <div className={clsx("flex flex-col items-center gap-3 sm:flex-row", className)}>
      <a
        href={profile.cv[locale]}
        download
        className="group/cv inline-flex w-full items-center justify-center gap-2 whitespace-nowrap rounded-full border border-white/20 bg-white/[0.05] px-6 py-3 text-sm font-semibold text-white transition-colors duration-300 hover:border-white/30 hover:bg-white/10 sm:w-auto"
      >
        <LuDownload aria-hidden className="transition-transform duration-300 group-hover/cv:translate-y-0.5" />
        {t.cv.label}
      </a>
      <a
        href={profile.cv[other]}
        download
        className="whitespace-nowrap px-2 py-1.5 text-sm text-zinc-400 underline decoration-zinc-600 underline-offset-4 transition-colors hover:text-white"
      >
        {t.cv.other}
      </a>
    </div>
  );
}
