"use client";

import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import {
  Footer, Header, Live, SectionHead, btnLine, btnSignal, features, lettersHref, steps, wrap,
} from "@/components/portal-view";
import { sampleLetters } from "@/components/landing/brand";
import { directory, type LetterStatus } from "@/lib/data";
import { useI18n } from "@/lib/i18n";
import { useSso } from "@/lib/sso";
import { cn } from "@/lib/utils";

/* Option 3 · Ledger — a hero built around a live letter register. */

const statusTone: Record<LetterStatus, string> = {
  Draft: "bg-m-chip text-m-chip-fg",
  Pending: "bg-m-signal-soft text-m-signal-ink",
  "In Review": "bg-[rgba(95,180,200,0.16)] text-m-primary dark:text-m-primary-glow",
  Published: "bg-[rgba(76,195,138,0.14)] text-[#1f8a5b] dark:text-[#4cc38a]",
  Returned: "bg-[rgba(240,120,108,0.14)] text-[#c2453a] dark:text-[#f0786c]",
  Archived: "bg-m-chip text-m-chip-fg",
};

const ledgerRows = sampleLetters.slice(0, 6);

function Ledger() {
  const { t, tv } = useI18n();
  return (
    <div className="mint-panel overflow-hidden rounded-mint border border-m-line-hi text-left">
      <div className="flex items-center justify-between gap-4 border-b border-m-line px-5 py-4">
        <Live>{t("Letter register")}</Live>
        <span className="flex gap-1.5" aria-hidden>
          {[0, 1, 2].map((i) => <span key={i} className="size-2.5 rounded-full bg-m-line-hi" />)}
        </span>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full min-w-[720px] text-sm">
          <thead>
            <tr className="font-mint-mono text-[11.5px] tracking-[0.06em] text-m-muted uppercase">
              {(["Reference", "Subject", "From", "To", "Status"] as const).map((h) => (
                <th key={h} scope="col" className="px-5 py-3 text-left font-normal">{t(h)}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {ledgerRows.map((l) => (
              <tr key={l.id} className="border-t border-m-line transition-colors hover:bg-m-row-hover">
                <td className="px-5 py-3.5 font-mint-mono text-[12.5px] whitespace-nowrap text-m-label">{l.reference}</td>
                <td className="max-w-[22rem] truncate px-5 py-3.5 font-medium text-m-strong">{l.subject}</td>
                <td className="max-w-[12rem] truncate px-5 py-3.5 text-m-text-2">{l.sender}</td>
                <td className="max-w-[12rem] truncate px-5 py-3.5 text-m-text-2">{l.recipient}</td>
                <td className="px-5 py-3.5">
                  <span className={cn("inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-medium whitespace-nowrap before:size-1.5 before:rounded-full before:bg-current", statusTone[l.status])}>
                    {tv(l.status)}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function Hero({ startHref }: { startHref: string }) {
  const { t } = useI18n();
  const { user } = useSso();
  const [before, after = ""] = t("One register for {highlight} your institution sends and receives.").split("{highlight}");
  return (
    <section aria-labelledby="hero-title" className="relative overflow-hidden bg-m-base text-m-text">
      <div aria-hidden className="absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_50%_0%,rgba(42,127,150,0.16),transparent_70%)] dark:bg-[radial-gradient(ellipse_60%_50%_at_50%_0%,rgba(42,127,150,0.35),transparent_70%)]" />
      <div aria-hidden className="absolute inset-0 bg-[linear-gradient(var(--m-line)_1px,transparent_1px),linear-gradient(90deg,var(--m-line)_1px,transparent_1px)] [background-size:56px_56px] [mask-image:radial-gradient(ellipse_70%_60%_at_50%_20%,#000,transparent)]" />
      <div className={cn(wrap, "relative pt-24 pb-0 text-center max-sm:pt-16")}>
        <span className="mint-label">{t("Letter Management System")}</span>
        <h1 id="hero-title" className="mx-auto mt-5 max-w-[14em] text-[clamp(40px,6vw,80px)] leading-[1] font-semibold tracking-[-0.045em] text-balance text-m-strong">
          {before}<span className="text-m-signal-display">{t("every letter")}</span>{after}
        </h1>
        {user && <p className="mt-6 font-semibold">{t("Welcome back, {name}", { name: user.name.split(" ")[0] })}</p>}
        <p className="mx-auto mt-6 max-w-[36em] text-lg text-m-text-2">
          {t("Draft, sign, route and verify official correspondence between offices and institutions, with every action on the record.")}
        </p>
        <div className="mt-9 flex flex-wrap justify-center gap-3">
          <a href={startHref} className={btnSignal}>{user ? t("Go to dashboard") : t("Get started")} <ArrowRight className="size-4" /></a>
          <a href="#features" className={btnLine}>{t("Explore features")}</a>
        </div>
        <div className="relative mt-16 [mask-image:linear-gradient(to_bottom,#000_70%,transparent)]">
          <Ledger />
        </div>
      </div>
    </section>
  );
}

function Stats() {
  const { t, locale } = useI18n();
  const fmt = new Intl.NumberFormat(locale === "am" ? "am-ET" : "en-US");
  const stats = [
    [fmt.format(directory.length), t("Institutions")],
    [fmt.format(directory.reduce((n, o) => n + o.letters, 0)), t("Letters exchanged")],
    [fmt.format(directory.reduce((n, o) => n + o.users, 0)), t("Staff accounts")],
    ["2FA", t("On every account")],
  ];
  return (
    <section aria-label={t("Letters exchanged")} className="border-b border-m-line bg-m-base-2">
      <dl className={cn(wrap, "grid grid-cols-2 lg:grid-cols-4")}>
        {stats.map(([value, label], i) => (
          <div key={label} className={cn("py-9 lg:px-8", i % 2 === 1 && "max-lg:border-l max-lg:pl-6", i > 0 && "lg:border-l", i > 1 && "max-lg:border-t", "border-m-line", i === 0 && "lg:pl-0")}>
            <dt className="font-mint-mono text-[12px] tracking-[0.06em] text-m-muted uppercase">{label}</dt>
            <dd className="mt-2 text-[clamp(32px,4vw,48px)] leading-none font-semibold tracking-[-0.04em]">{value}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

function FeatureRows({ href }: { href: string }) {
  const { t } = useI18n();
  return (
    <section id="features" aria-labelledby="features-title" className="scroll-mt-[71px] py-26 max-sm:py-16">
      <div className={wrap}>
        <SectionHead id="features-title" label={t("Features")} title={t("Every letter, handled end to end")}>
          {t("Register, send, route and verify official correspondence in one place.")}
        </SectionHead>
        <ul className="border-t border-m-line">
          {features.map((f, i) => (
            <li key={f.name}>
              <Link href={href} className="group grid items-center gap-x-8 gap-y-2 border-b border-m-line px-2 py-7 transition-colors hover:bg-m-row-hover md:grid-cols-[4rem_1.1fr_1.5fr_auto]">
                <span className="font-mint-mono text-[13px] text-m-signal-ink">{String(i + 1).padStart(2, "0")}</span>
                <span className="flex items-center gap-3">
                  <f.icon className="size-5 text-m-label" />
                  <span className="text-[26px] leading-tight font-semibold tracking-[-0.02em]">{t(f.name)}</span>
                </span>
                <span className="text-m-muted">{t(f.text)}</span>
                <span className="hidden size-[42px] place-items-center rounded-full border border-m-line-hi transition group-hover:border-m-signal group-hover:bg-m-signal group-hover:text-[#1a0d00] md:grid">
                  <ArrowUpRight className="size-4" />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Timeline() {
  const { t } = useI18n();
  return (
    <section id="workflow" aria-labelledby="workflow-title" className="scroll-mt-[71px] border-y border-m-line bg-m-base-2 py-26 text-m-text max-sm:py-16">
      <div className={wrap}>
        <SectionHead id="workflow-title" label={t("How it works")} title={t("From first sign-in to final response, nothing gets lost.")} />
        <ol className="relative grid gap-10 md:grid-cols-3">
          <span aria-hidden className="absolute top-[22px] right-0 left-0 hidden h-px bg-[linear-gradient(90deg,var(--m-signal),var(--m-primary-hi),transparent)] md:block" />
          {steps.map((s, i) => (
            <li key={s.title} className="relative">
              <span className="relative grid size-11 place-items-center rounded-full border border-m-signal bg-m-base text-m-signal">
                <s.icon className="size-5" />
              </span>
              <span className="mt-6 block font-mint-mono text-[12.5px] tracking-[0.06em] text-m-muted">{t("Step")} {String(i + 1).padStart(2, "0")}</span>
              <h3 className="mt-2 text-2xl font-semibold tracking-[-0.02em] text-m-strong">{t(s.title)}</h3>
              <p className="mt-2 text-m-muted">{t(s.text)}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function DesignLedger() {
  const { user } = useSso();
  const href = lettersHref(Boolean(user));
  return (
    <div className="mint flex min-h-svh flex-1 flex-col bg-m-base text-[16.5px] leading-[1.6] text-m-text">
      <Header />
      <main className="flex-1">
        <Hero startHref={href} />
        <Stats />
        <FeatureRows href={href} />
        <Timeline />
      </main>
      <Footer />
    </div>
  );
}
