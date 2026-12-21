"use client";

import Image from "next/image";
import { LuArrowUpRight, LuCheck } from "react-icons/lu";
import { useLanguage } from "@/context/language-context";
import { useSectionInView } from "@/lib/hooks";
import type { ImpactCase } from "@/lib/i18n/types";
import Reveal from "./ui/Reveal";
import SectionHeading from "./ui/SectionHeading";
import SpotlightCard from "./ui/SpotlightCard";

const SHOP_URL = "https://oticasbrasil.com.br";

function CaseHeader({ data }: { data: ImpactCase }) {
  return (
    <>
      <p className="text-sm font-medium text-indigo-200/80">{data.kind}</p>
      <h3 className="mt-2 text-2xl font-semibold tracking-tight text-white sm:text-3xl">{data.title}</h3>
      <p className="mt-3 leading-relaxed text-zinc-400">{data.summary}</p>
    </>
  );
}

function CasePoints({ points }: { points: ImpactCase["points"] }) {
  return (
    <ul className="mt-7 grid gap-x-8 gap-y-6 sm:grid-cols-2">
      {points.map((point) => (
        <li key={point.title}>
          <p className="font-semibold tracking-tight text-white">{point.title}</p>
          <p className="mt-1 text-sm leading-relaxed text-zinc-400">{point.text}</p>
        </li>
      ))}
    </ul>
  );
}

export default function Impact() {
  const { ref } = useSectionInView("impact");
  const { t } = useLanguage();
  const { kpis, footnote, crm, shop, archTitle, archText, ...heading } = t.impact;

  return (
    <section ref={ref} id="impact" className="scroll-mt-24 px-5 py-24 sm:px-8 sm:py-32">
      <div className="mx-auto max-w-6xl">
        <SectionHeading {...heading} />

        <Reveal>
          <dl className="grid gap-8 border-y border-white/10 py-8 sm:grid-cols-3 sm:gap-6">
            {kpis.map((kpi) => (
              <div key={kpi.label} className="flex flex-col-reverse justify-end">
                <dt className="mt-2 max-w-[17rem] text-sm leading-snug text-zinc-400">{kpi.label}</dt>
                <dd className="whitespace-nowrap text-4xl font-semibold tracking-tight text-white sm:text-3xl md:text-4xl lg:text-5xl">
                  {kpi.value}
                </dd>
              </div>
            ))}
          </dl>
          <p className="mt-4 max-w-3xl text-xs leading-relaxed text-zinc-500">{footnote}</p>
        </Reveal>

        <div className="mt-12 space-y-5">
          <Reveal>
            <SpotlightCard lift={false} innerClassName="grid lg:grid-cols-[1.5fr_1fr]">
              <div className="p-6 sm:p-9">
                <CaseHeader data={crm} />
                <CasePoints points={crm.points} />
              </div>
              <div className="flex flex-col border-t border-white/10 bg-white/[0.02] p-6 sm:p-9 lg:border-l lg:border-t-0">
                <p className="text-sm text-zinc-400">{crm.replacedTitle}</p>
                <ul className="mt-3 divide-y divide-white/[0.07]">
                  {crm.replaced.map(({ tool, use }) => (
                    <li key={tool} className="flex items-baseline justify-between gap-4 py-3 text-sm">
                      <span className="text-zinc-500 line-through decoration-zinc-600">{tool}</span>
                      <span className="text-right text-zinc-200">{use}</span>
                    </li>
                  ))}
                </ul>
                <p className="mt-auto border-t border-white/10 pt-5 font-semibold text-emerald-200">{crm.replacedTotal}</p>
              </div>
            </SpotlightCard>
          </Reveal>

          <Reveal>
            <SpotlightCard lift={false} glow="52 211 153" innerClassName="grid lg:grid-cols-2">
              <div className="p-6 sm:p-9">
                <CaseHeader data={shop} />
                <CasePoints points={shop.points} />
                <a
                  href={SHOP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-8 inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-ink-950 transition-colors duration-300 hover:bg-zinc-200"
                >
                  {shop.cta}
                  <LuArrowUpRight aria-hidden />
                </a>
              </div>
              <div className="flex flex-col border-t border-white/10 bg-white/[0.02] lg:border-l lg:border-t-0">
                <div className="relative aspect-[16/9] overflow-hidden border-b border-white/10">
                  <Image
                    src="/projects/oticas.webp"
                    alt={shop.imageAlt}
                    fill
                    sizes="(min-width: 1024px) 50vw, 100vw"
                    className="object-cover object-top"
                  />
                </div>
                <div className="p-6 sm:p-9">
                  <p className="text-sm text-zinc-400">{shop.flowTitle}</p>
                  <ol className="mt-4 space-y-3">
                    {shop.flow.map((step) => (
                      <li key={step} className="flex items-start gap-3 text-sm text-zinc-200">
                        <LuCheck aria-hidden className="mt-0.5 shrink-0 text-emerald-300" />
                        {step}
                      </li>
                    ))}
                  </ol>
                </div>
              </div>
            </SpotlightCard>
          </Reveal>

          <Reveal className="grid gap-2 px-1 pt-6 md:grid-cols-[16rem_1fr] md:gap-8">
            <h3 className="font-semibold tracking-tight text-white">{archTitle}</h3>
            <p className="leading-relaxed text-zinc-400">{archText}</p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
