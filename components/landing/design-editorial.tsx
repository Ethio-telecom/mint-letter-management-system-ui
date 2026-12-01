"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Building2, Check, FilePen, Send, ShieldCheck, type LucideIcon } from "lucide-react";
import { RuledField } from "@/components/landing/backdrops";
import {
  BDMS_URL, Footer, Header, Live, btnLine, btnSignal, features, lettersHref, steps, wrap,
} from "@/components/portal-view";
import { useI18n, type TranslationKey } from "@/lib/i18n";
import { useSso } from "@/lib/sso";
import { cn } from "@/lib/utils";

/* Design 3 · Editorial — a paper letter in the hero, sticky section titles and a role-to-role flow. */

/** An official letter on letterhead, with signature and stamp. Paper stays white in both themes. */
function PaperLetter() {
  const { t } = useI18n();
  return (
    <div className="relative mx-auto w-full max-w-[460px]">
      <div aria-hidden className="absolute inset-0 translate-x-4 translate-y-4 rotate-2 rounded-[14px] border border-m-line-hi bg-m-surface" />
      <figure className="relative -rotate-1 rounded-[14px] bg-white p-8 text-[#0b2129] shadow-[0_30px_60px_-20px_rgba(6,26,32,0.35)] max-sm:p-6">
        <div className="flex items-center gap-3 border-b-2 border-[#155062] pb-4">
          <Image src="/logo.png" alt="" width={44} height={44} className="size-11 object-contain" />
          <div className="leading-tight">
            <p className="text-[13px] font-semibold">{t("Ministry of Innovation and Technology")}</p>
            <p className="font-mint-mono text-[10px] tracking-[0.06em] text-[#577078] uppercase">{t("Letter Management System")}</p>
          </div>
        </div>
        <dl className="mt-4 grid grid-cols-[auto_1fr] gap-x-3 gap-y-1 font-mint-mono text-[11.5px] text-[#35505a]">
          <dt>{t("Reference")}</dt><dd className="text-right">MInT/2026/0142</dd>
          <dt>{t("To")}</dt><dd className="text-right">{t("Ministry of Peace")}</dd>
        </dl>
        <p className="mt-5 text-[15px] font-semibold">{t("Request for joint ICT infrastructure review")}</p>
        <div aria-hidden className="mt-3 grid gap-2">
          {["100%", "94%", "98%", "88%", "96%", "60%"].map((w, i) => (
            <span key={i} className="h-[7px] rounded-full bg-[#e3eef1]" style={{ width: w }} />
          ))}
        </div>
        <div className="mt-7 flex items-end justify-between">
          <svg aria-hidden viewBox="0 0 140 50" className="h-12 w-32 text-[#155062]">
            <path d="M4 38 C 18 8, 26 8, 30 30 S 44 46, 52 22 S 66 4, 72 28 S 90 40, 100 20 L 136 18" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
          </svg>
          <span className="grid size-[92px] rotate-[-12deg] place-items-center rounded-full border-[3px] border-double border-[#cf6a00] text-center font-mint-mono text-[11px] leading-tight font-semibold tracking-[0.08em] text-[#cf6a00] uppercase">
            {t("Approved")}
          </span>
        </div>
      </figure>
      <div className="absolute -top-5 -left-4 flex items-center gap-2 rounded-full border border-m-line-hi bg-m-base-2 py-1.5 pr-4 pl-1.5 text-sm font-medium shadow-lg max-sm:left-2">
        <span className="grid size-7 place-items-center rounded-full bg-m-primary text-white"><Check className="size-4" strokeWidth={3} /></span>
        {t("Signed")}
      </div>
      <div className="absolute -bottom-5 left-1/2 flex -translate-x-1/2 items-center whitespace-nowrap gap-2 rounded-full border border-m-line-hi bg-m-base-2 py-1.5 pr-4 pl-1.5 text-sm font-medium shadow-lg">
        <span className="grid size-7 place-items-center rounded-full bg-m-signal text-[#1a0d00]"><Send className="size-3.5" /></span>
        {t("Letter dispatched")}
      </div>
    </div>
  );
}

function Hero({ startHref }: { startHref: string }) {
  const { t } = useI18n();
  const { user } = useSso();
  const words: TranslationKey[] = ["Draft", "Sign", "Dispatch", "Track"];
  return (
    <section aria-labelledby="hero-title" className="relative overflow-hidden border-b border-m-line">
      <RuledField />
      <div className={cn(wrap, "relative grid items-center gap-16 py-24 max-sm:gap-12 max-sm:py-16 lg:grid-cols-[1.1fr_1fr]")}>
        <div>
          <Live>{t("Letter Management System")}</Live>
          <h1 id="hero-title" className="mt-6 text-[clamp(52px,7.5vw,104px)] leading-[0.92] font-semibold tracking-[-0.05em] text-m-strong">
            {words.map((w, i) => (
              <span key={w} className={cn("block", i === words.length - 1 && "text-m-signal-display")}>{t(w)}.</span>
            ))}
          </h1>
          {user && <p className="mt-6 font-semibold">{t("Welcome back, {name}", { name: user.name.split(" ")[0] })}</p>}
          <p className="mt-7 max-w-[30em] text-[19px] text-m-text-2">
            {t("Draft, sign, route and verify official correspondence between offices and institutions, with every action on the record.")}
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <a href={startHref} className={btnSignal}>{user ? t("Go to dashboard") : t("Get started")} <ArrowRight className="size-4" /></a>
            <a href="#features" className={btnLine}>{t("Explore features")}</a>
          </div>
        </div>
        <PaperLetter />
      </div>
    </section>
  );
}

/** Section with a title that stays in view while its content scrolls past. */
function StickySection({ id, label, title, text, children, className }: { id: string; label: string; title: string; text?: string; children: React.ReactNode; className?: string }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className={cn("scroll-mt-[71px] py-26 max-sm:py-16", className)}>
      <div className={cn(wrap, "grid gap-12 lg:grid-cols-[0.8fr_1.2fr]")}>
        <div className="lg:sticky lg:top-28 lg:self-start">
          <span className="mint-label">{label}</span>
          <h2 id={`${id}-title`} className="mt-3.5 text-[clamp(34px,4vw,52px)] leading-[1.02] font-semibold tracking-[-0.035em] text-balance">{title}</h2>
          {text && <p className="mt-5 max-w-[26em] text-m-muted">{text}</p>}
        </div>
        <div>{children}</div>
      </div>
    </section>
  );
}

function FeatureStack({ href }: { href: string }) {
  const { t } = useI18n();
  return (
    <StickySection id="features" label={t("Features")} title={t("Every letter, handled end to end")} text={t("Register, send, route and verify official correspondence in one place.")}>
      <ul className="grid gap-4">
        {features.map((f) => (
          <li key={f.name}>
            <Link href={href} className="group flex gap-6 rounded-mint border border-m-line bg-m-base-2 p-7 transition hover:border-m-line-hi hover:shadow-[0_18px_40px_-24px_rgba(21,80,98,0.35)] max-sm:flex-col max-sm:gap-4">
              <span className="grid size-14 shrink-0 place-items-center rounded-2xl bg-[linear-gradient(160deg,var(--m-primary),#0b3240)] text-white">
                <f.icon className="size-6" />
              </span>
              <span className="min-w-0 flex-1">
                <span className="flex items-start justify-between gap-4">
                  <span className="text-[24px] leading-tight font-semibold tracking-[-0.02em]">{t(f.name)}</span>
                  <ArrowUpRight className="size-5 shrink-0 text-m-muted transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-m-signal-ink" />
                </span>
                <span className="mt-2 block text-m-muted">{t(f.text)}</span>
                <span className="mt-4 flex flex-wrap gap-1.5">
                  {f.tags.map((tag) => (
                    <span key={tag} className="rounded-full bg-m-chip px-2.5 py-0.5 font-mint-mono text-[11.5px] tracking-[0.04em] text-m-chip-fg uppercase">{t(tag)}</span>
                  ))}
                </span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </StickySection>
  );
}

const flow: { role: TranslationKey; action: TranslationKey; icon: LucideIcon }[] = [
  { role: "Staff", action: "Draft", icon: FilePen },
  { role: "Approver", action: "Approved", icon: ShieldCheck },
  { role: "Records Officer", action: "Dispatched", icon: Send },
  { role: "Institutions", action: "Received", icon: Building2 },
];

function Flow() {
  const { t } = useI18n();
  return (
    <StickySection id="workflow" label={t("How it works")} title={t("From first sign-in to final response, nothing gets lost.")} className="border-y border-m-line bg-m-base-2">
      <ol className="relative grid gap-3">
        <span aria-hidden className="absolute top-8 bottom-8 left-[27px] w-px border-l-2 border-dashed border-m-line-hi" />
        {flow.map((n, i) => (
          <li key={n.role} className="relative flex items-center gap-5 rounded-mint border border-m-line bg-m-base p-4 pr-6">
            <span className={cn("relative z-10 grid size-14 shrink-0 place-items-center rounded-full border-4 border-m-base-2", i === flow.length - 1 ? "bg-m-signal text-[#1a0d00]" : "bg-m-primary text-white")}>
              <n.icon className="size-5" />
            </span>
            <span className="flex-1">
              <span className="block text-lg font-semibold">{t(n.role)}</span>
              <span className="font-mint-mono text-[12px] tracking-[0.06em] text-m-muted uppercase">{t(n.action)}</span>
            </span>
            <span className="font-mint-mono text-[13px] text-m-signal-ink">{String(i + 1).padStart(2, "0")}</span>
          </li>
        ))}
      </ol>
      <div className="mt-12 grid gap-8 sm:grid-cols-3">
        {steps.map((s) => (
          <div key={s.title}>
            <s.icon className="size-5 text-m-label" />
            <h3 className="mt-3 font-semibold">{t(s.title)}</h3>
            <p className="mt-1 text-[15px] text-m-muted">{t(s.text)}</p>
          </div>
        ))}
      </div>
    </StickySection>
  );
}

export function DesignEditorial() {
  const { user } = useSso();
  const href = lettersHref(Boolean(user));
  return (
    <div className="mint flex min-h-svh flex-1 flex-col bg-m-base text-[16.5px] leading-[1.6] text-m-text">
      <Header />
      <main className="flex-1">
        <Hero startHref={user ? href : BDMS_URL} />
        <FeatureStack href={href} />
        <Flow />
      </main>
      <Footer />
    </div>
  );
}
