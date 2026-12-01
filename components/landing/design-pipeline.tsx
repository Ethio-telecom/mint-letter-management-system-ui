"use client";

import Link from "next/link";
import { ArrowRight, BadgeCheck, CheckCircle2, Inbox, PenLine, Route, Send, type LucideIcon } from "lucide-react";
import {
  BDMS_URL, Footer, GoArrow, Header, SectionHead, btnLine, btnSignal, cell, features, lettersHref, steps, wrap,
} from "@/components/portal-view";
import { useI18n, type TranslationKey } from "@/lib/i18n";
import { useSso } from "@/lib/sso";
import { cn } from "@/lib/utils";

/* Design 4 · Pipeline — centred hero over a five-stage letter pipeline and a varied bento. */

const stages: { name: TranslationKey; icon: LucideIcon }[] = [
  { name: "Register", icon: Inbox },
  { name: "Route", icon: Route },
  { name: "Approve", icon: CheckCircle2 },
  { name: "Sign", icon: PenLine },
  { name: "Dispatch", icon: Send },
];

function Pipeline() {
  const { t } = useI18n();
  return (
    <div className="relative mt-16">
      {/* Track with a travelling signal dot */}
      <div aria-hidden className="absolute top-[42px] right-[10%] left-[10%] hidden h-0.5 overflow-hidden rounded-full bg-m-line-hi md:block">
        <span className="absolute inset-y-0 w-24 animate-[mint-travel_4.5s_linear_infinite] bg-[linear-gradient(90deg,transparent,var(--m-signal),transparent)] motion-reduce:hidden" />
      </div>
      <ol className="relative grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-5">
        {stages.map((s, i) => (
          <li key={s.name} className="flex flex-col items-center gap-3 rounded-mint border border-m-line bg-m-base-2 px-3 pt-5 pb-4 text-center shadow-[0_1px_2px_rgba(21,80,98,0.06)] dark:shadow-none">
            <span className={cn("grid size-11 place-items-center rounded-full", i === stages.length - 1 ? "bg-m-signal text-[#1a0d00]" : "bg-m-primary text-white dark:bg-m-surface dark:text-m-primary-glow")}>
              <s.icon className="size-5" />
            </span>
            <span className="font-mint-mono text-[11px] tracking-[0.06em] text-m-muted">{String(i + 1).padStart(2, "0")}</span>
            <span className="-mt-2 font-semibold">{t(s.name)}</span>
          </li>
        ))}
      </ol>
    </div>
  );
}

function Hero({ startHref }: { startHref: string }) {
  const { t } = useI18n();
  const { user } = useSso();
  const [before, after = ""] = t("Official correspondence, {highlight}.").split("{highlight}");
  return (
    <section aria-labelledby="hero-title" className="relative overflow-hidden border-b border-m-line">
      <div aria-hidden className="absolute -top-48 left-1/2 size-[44rem] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,var(--m-signal-soft),transparent_65%)]" />
      <div aria-hidden className="absolute inset-0 bg-[radial-gradient(var(--m-line-hi)_1px,transparent_1px)] [background-size:24px_24px] [mask-image:radial-gradient(ellipse_60%_55%_at_50%_30%,#000,transparent)]" />
      <div className={cn(wrap, "relative pt-24 pb-20 text-center max-sm:pt-16 max-sm:pb-14")}>
        <span className="inline-flex items-center gap-2 rounded-full border border-m-line-hi bg-m-base-2 py-1 pr-4 pl-1 text-sm">
          <span className="rounded-full bg-m-primary px-2.5 py-0.5 font-mint-mono text-[11px] tracking-[0.06em] text-white uppercase">MInT</span>
          {t("Letter Management System")}
        </span>
        <h1 id="hero-title" className="mx-auto mt-7 max-w-[13em] text-[clamp(44px,6.6vw,92px)] leading-[0.98] font-semibold tracking-[-0.045em] text-balance text-m-strong">
          {before}<span className="relative whitespace-nowrap text-m-signal-display">{t("fully digital")}</span>{after}
        </h1>
        {user && <p className="mt-6 font-semibold">{t("Welcome back, {name}", { name: user.name.split(" ")[0] })}</p>}
        <p className="mx-auto mt-6 max-w-[34em] text-lg text-m-text-2">
          {t("Draft, sign, route and verify official correspondence between offices and institutions, with every action on the record.")}
        </p>
        <div className="mt-9 flex flex-wrap justify-center gap-3">
          <a href={startHref} className={btnSignal}>{user ? t("Go to dashboard") : t("Get started")} <ArrowRight className="size-4" /></a>
          <a href="#features" className={btnLine}>{t("Explore features")}</a>
        </div>
        <Pipeline />
      </div>
    </section>
  );
}

function Bento({ href }: { href: string }) {
  const { t } = useI18n();
  const [outgoing, incoming, internal, memos, tracking] = features;
  const small = cn(cell, "border-m-line bg-m-base-2 hover:border-m-line-hi");
  return (
    <section id="features" aria-labelledby="features-title" className="scroll-mt-[71px] py-26 max-sm:py-16">
      <div className={wrap}>
        <SectionHead id="features-title" label={t("Features")} title={t("Every letter, handled end to end")}>
          {t("Register, send, route and verify official correspondence in one place.")}
        </SectionHead>
        <div className="grid gap-4 md:grid-cols-6">
          {[outgoing, incoming].map((f, i) => (
            <Link key={f.name} href={href} className={cn(small, "md:col-span-3", i === 0 && "border-transparent bg-[linear-gradient(160deg,var(--m-primary),#0b3240)] text-[#e8f2f4] hover:border-transparent")}>
              <f.icon className={cn("size-7", i === 0 ? "text-m-signal" : "text-m-label")} />
              <GoArrow inverted={i === 0} />
              <h3 className="mt-auto pt-16 text-[28px] leading-tight font-semibold tracking-[-0.02em]">{t(f.name)}</h3>
              <p className={cn("mt-2 max-w-[30em]", i === 0 ? "text-[#cfe1e5]" : "text-m-muted")}>{t(f.text)}</p>
            </Link>
          ))}
          {[internal, memos].map((f) => (
            <Link key={f.name} href={href} className={cn(small, "md:col-span-2")}>
              <f.icon className="size-6 text-m-label" />
              <GoArrow />
              <h3 className="mt-auto pt-12 text-2xl leading-tight font-semibold tracking-[-0.02em]">{t(f.name)}</h3>
              <p className="mt-2 text-[15px] text-m-muted">{t(f.text)}</p>
            </Link>
          ))}
          <Link href={href} className={cn(small, "md:col-span-2")}>
            <tracking.icon className="size-6 text-m-label" />
            <GoArrow />
            <span className="mt-6 flex items-center gap-2 rounded-xl border border-dashed border-m-line-hi px-3 py-2.5 font-mint-mono text-[13px]">
              <BadgeCheck className="size-4 shrink-0 text-[#1f8a5b] dark:text-[#4cc38a]" /> MInT/2026/0142
            </span>
            <h3 className="mt-auto pt-6 text-2xl leading-tight font-semibold tracking-[-0.02em]">{t(tracking.name)}</h3>
            <p className="mt-2 text-[15px] text-m-muted">{t(tracking.text)}</p>
          </Link>
        </div>
      </div>
    </section>
  );
}

function NumberedSteps() {
  const { t } = useI18n();
  return (
    <section id="workflow" aria-labelledby="workflow-title" className="scroll-mt-[71px] border-y border-m-line bg-m-base-2 py-26 max-sm:py-16">
      <div className={wrap}>
        <SectionHead id="workflow-title" label={t("How it works")} title={t("From first sign-in to final response, nothing gets lost.")} />
        <ol className="grid gap-4 md:grid-cols-3">
          {steps.map((s, i) => (
            <li key={s.title} className="relative overflow-hidden rounded-mint border border-m-line bg-m-base p-7">
              <span aria-hidden className="mint-wordmark absolute -top-6 -right-2 text-[150px] leading-none font-bold tracking-[-0.06em] select-none">
                {i + 1}
              </span>
              <s.icon className="relative size-6 text-m-signal-ink" />
              <h3 className="relative mt-24 text-2xl font-semibold tracking-[-0.02em]">{t(s.title)}</h3>
              <p className="relative mt-2 text-m-muted">{t(s.text)}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function DesignPipeline() {
  const { user } = useSso();
  const href = lettersHref(Boolean(user));
  return (
    <div className="mint flex min-h-svh flex-1 flex-col bg-m-base text-[16.5px] leading-[1.6] text-m-text">
      <Header />
      <main className="flex-1">
        <Hero startHref={user ? href : BDMS_URL} />
        <Bento href={href} />
        <NumberedSteps />
      </main>
      <Footer />
    </div>
  );
}
