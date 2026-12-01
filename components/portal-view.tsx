"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState, type ReactNode } from "react";
import {
  ArrowRight, ArrowUpRight, Building2, Check, FilePen, Fingerprint, Inbox, LogOut, Mail, MapPin,
  Moon, Route, ScanSearch, Send, StickyNote, Sun, type LucideIcon,
} from "lucide-react";
import { useTheme } from "next-themes";
import { GlowField } from "@/components/landing/backdrops";
import {
  DropdownMenu, DropdownMenuContent, DropdownMenuGroup, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { cn } from "@/lib/utils";
import { useI18n, type Locale, type TranslationKey } from "@/lib/i18n";
import { useSso } from "@/lib/sso";

/* ───────────── Content ───────────── */

export type Feature = {
  name: TranslationKey;
  text: TranslationKey;
  /** Workflow steps shown in the card's mono label. */
  tags: TranslationKey[];
  icon: LucideIcon;
};

export const features: Feature[] = [
  { name: "Outgoing letters", text: "Draft, approve, sign and dispatch official letters to other institutions.", tags: ["Draft", "Sign", "Dispatch"], icon: Send },
  { name: "Incoming letters", text: "Register letters received from other institutions and route them to the right office.", tags: ["Register", "Route", "Reply"], icon: Inbox },
  { name: "Internal letters", text: "Exchange letters between departments and offices within your institution.", tags: ["Create", "Route", "Acknowledge"], icon: Building2 },
  { name: "Memos", text: "Share memos across offices and see who has acted on them.", tags: ["Share", "Read", "Act"], icon: StickyNote },
  { name: "Tracking & verification", text: "See who holds every letter and confirm its authenticity by reference number.", tags: ["Track", "Verify"], icon: ScanSearch },
];

/** The route of the sample letter in the hero panel and the lead feature card. */
export const trail: TranslationKey[] = ["Draft", "Approved", "Signed", "Dispatched"];

export const steps: { icon: LucideIcon; title: TranslationKey; text: TranslationKey }[] = [
  { icon: Fingerprint, title: "Sign in once", text: "One account with two-step verification opens your institution's letter workspace." },
  { icon: FilePen, title: "Register or draft", text: "Record incoming letters or draft new ones, each with its own reference number." },
  { icon: Route, title: "Route, sign and dispatch", text: "Letters move through review and approval, with every action on the record." },
];

export const nav: { href: string; label: TranslationKey }[] = [
  { href: "#features", label: "Features" },
  { href: "#workflow", label: "How it works" },
];

export const SUPPORT_EMAIL = "support@gdop.gov.et";

/** External entry point for "Sign in" and "Get started". */
export const BDMS_URL = "https://bdms.gdop.gov.et/";

/** The letter system: straight in with a session, via SSO sign-in without one. */
export function lettersHref(signedIn: boolean) {
  return signedIn ? "/dashboard" : `/sign-in?next=${encodeURIComponent("/login")}`;
}

/* ───────────── Shared pieces ───────────── */

export const wrap = "mx-auto w-full max-w-[1240px] px-5 sm:px-7";

const btn = "inline-flex items-center gap-2.5 rounded-full border border-transparent px-5 py-3 text-[15.5px] font-semibold transition focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-m-signal-ink";
export const btnSignal = cn(btn, "bg-m-signal text-[#1a0d00] hover:-translate-y-px hover:bg-[#ffab45]");
export const btnLine = cn(btn, "border-m-line-hi text-m-text hover:border-m-text");

/** Pulsing orange status dot with a `live` label, as on the MInT site. */
export function Live({ children }: { children: ReactNode }) {
  return (
    <span className="inline-flex items-center gap-2 font-mint-mono text-[12.5px] tracking-[0.06em] text-m-signal-ink uppercase">
      <span className="size-2 rounded-full bg-m-signal shadow-[0_0_0_4px_var(--m-signal-soft)]" />
      {children}
    </span>
  );
}

export function SectionHead({ id, label, title, children }: { id: string; label: string; title: string; children?: ReactNode }) {
  return (
    <div className="mb-11 flex flex-col items-start justify-between gap-8 md:flex-row md:items-end">
      <div>
        <span className="mint-label">{label}</span>
        <h2 id={id} className="mt-3.5 max-w-[15em] text-[clamp(34px,4.2vw,56px)] leading-[1.02] font-semibold tracking-[-0.035em] text-balance">
          {title}
        </h2>
      </div>
      {children && <p className="m-0 max-w-[30em] text-m-muted">{children}</p>}
    </div>
  );
}

export function Brand() {
  const { t } = useI18n();
  return (
    <Link href="/" className="flex min-w-0 items-center gap-3">
      <span className="grid size-[46px] shrink-0 place-items-center rounded-xl bg-white p-1 ring-1 ring-m-line-hi max-sm:size-[38px]">
        <Image src="/logo.png" alt="" width={38} height={38} className="size-full object-contain" priority />
      </span>
      <span className="flex min-w-0 flex-col gap-0.5">
        <b className="text-sm leading-4 font-semibold whitespace-nowrap max-sm:text-xs">{t("Letter Management System")}</b>
        <small className="truncate font-mint-mono text-[10px] leading-3 tracking-[0.06em] text-m-muted uppercase max-sm:hidden">
          {t("Ministry of Innovation and Technology")}
        </small>
      </span>
    </Link>
  );
}

/** EN / አማ segmented pill. */
function LanguagePill() {
  const { t, locale, setLocale } = useI18n();
  const options: { value: Locale; label: string }[] = [{ value: "en", label: "EN" }, { value: "am", label: "አማ" }];
  return (
    <div role="group" aria-label={t("Change language")} className="flex rounded-full border border-m-line-hi p-[3px]">
      {options.map((o) => (
        <button key={o.value} type="button" onClick={() => setLocale(o.value)} aria-pressed={locale === o.value}
          className={cn(
            "cursor-pointer rounded-full px-2.5 py-1 text-[13px] font-medium transition-colors max-sm:px-2",
            locale === o.value ? "bg-m-primary text-white dark:bg-m-text dark:text-m-base" : "text-m-muted hover:text-m-text",
          )}>
          {o.label}
        </button>
      ))}
    </div>
  );
}

function ThemeButton() {
  const { t } = useI18n();
  const { resolvedTheme, setTheme } = useTheme();
  return (
    <button type="button" aria-label={t("Toggle theme")} onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
      className="grid size-10 shrink-0 cursor-pointer place-items-center rounded-full border border-m-line-hi text-m-text transition hover:border-m-text hover:bg-m-surface max-sm:size-9">
      <Sun className="size-[18px] dark:hidden" />
      <Moon className="hidden size-[18px] dark:block" />
    </button>
  );
}

/** Which nav section is currently in view (scroll spy). Null while above the first section, e.g. on the hero. */
function useActiveSection(ids: string[]) {
  const [active, setActive] = useState<string | null>(null);
  const key = ids.join(",");
  useEffect(() => {
    const els = key.split(",").map((id) => document.getElementById(id)).filter((el): el is HTMLElement => Boolean(el));
    if (!els.length) return;
    const visible = new Set<string>();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) visible.add(e.target.id);
          else visible.delete(e.target.id);
        }
        // Prefer the last section in page order that crosses the band, so the lower one wins at boundaries.
        setActive(els.filter((el) => visible.has(el.id)).at(-1)?.id ?? null);
      },
      // A thin band below the sticky header decides which section is "current".
      { rootMargin: "-30% 0px -60% 0px" },
    );
    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [key]);
  return active;
}

/* ───────────── Sections ───────────── */

export function Header() {
  const { t } = useI18n();
  const { user, signOut } = useSso();
  const active = useActiveSection(nav.map((n) => n.href.slice(1)));
  return (
    <header className="sticky top-0 z-50 border-b border-m-line bg-m-header backdrop-blur-[14px]">
      <div className={cn(wrap, "flex min-h-[72px] items-center gap-7 max-sm:gap-2.5")}>
        <Brand />
        <nav className="ml-auto hidden gap-0.5 lg:flex">
          {nav.map((n) => {
            const current = active === n.href.slice(1);
            return (
              <a key={n.href} href={n.href} aria-current={current ? "location" : undefined}
                className={cn(
                  "rounded-full px-3.5 py-2 text-[15px] font-medium transition-colors",
                  current ? "bg-m-primary text-white dark:bg-m-text dark:text-m-base" : "text-m-text-2 hover:bg-m-surface hover:text-m-strong",
                )}>
                {t(n.label)}
              </a>
            );
          })}
        </nav>
        <div className="ml-auto flex items-center gap-2.5 lg:ml-0">
          <LanguagePill />
          <ThemeButton />
          {user ? (
            <DropdownMenu>
              <DropdownMenuTrigger className="flex cursor-pointer items-center gap-2 rounded-full border border-m-line-hi py-1 pr-3 pl-1 text-sm hover:bg-m-surface">
                <span className="flex size-8 items-center justify-center rounded-full bg-m-primary text-xs font-semibold text-white">
                  {user.name.split(" ").map((w) => w[0]).slice(0, 2).join("")}
                </span>
                <span className="hidden max-w-32 truncate sm:inline">{user.name}</span>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="min-w-56">
                <DropdownMenuGroup>
                  <DropdownMenuLabel>
                    <p className="font-medium text-foreground">{user.name}</p>
                    <p className="truncate text-xs font-normal">{user.username}</p>
                  </DropdownMenuLabel>
                </DropdownMenuGroup>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={signOut}>
                  <LogOut /> {t("Log out of all modules")}
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          ) : (
            <a href={BDMS_URL} className={cn(btnSignal, "max-sm:hidden")}>
              <span className="size-2 rounded-full bg-[#1a0d00] shadow-[0_0_0_3px_rgba(26,13,0,0.2)]" />
              {t("Sign in")}
            </a>
          )}
        </div>
      </div>
    </header>
  );
}

/** Tracking card for a sample letter, in the place of the MInT site's progress panel. */
export function TrackingPanel() {
  const { t } = useI18n();
  const done = 3;
  return (
    <aside aria-label={t("Letter in transit")} className="mint-panel rounded-mint border border-m-line-hi p-6.5 backdrop-blur-sm max-sm:p-5">
      <div className="flex items-center justify-between gap-4">
        <Live>{t("Letter in transit")}</Live>
        <span className="font-mint-mono text-[12.5px] tracking-[0.06em] text-m-muted">MInT/2026/0142</span>
      </div>
      <p className="mt-5 text-[22px] leading-tight font-semibold tracking-[-0.02em] text-m-strong">
        {t("Request for joint ICT infrastructure review")}
      </p>
      <p className="mt-1.5 flex flex-wrap items-center gap-x-2 text-sm text-m-text-2">
        {t("Ministry of Innovation and Technology")} <ArrowRight className="size-3.5 text-m-signal-display" /> {t("Ministry of Peace")}
      </p>
      <ol className="mt-5 grid gap-1.5">
        {trail.map((step, i) => {
          const isDone = i < done;
          const isCurrent = i === done;
          return (
            <li key={step} className={cn("flex items-center gap-3 rounded-xl px-3 py-2.5 text-[15px]", isCurrent ? "bg-m-signal-soft" : "bg-m-row-hover")}>
              <span className={cn(
                "grid size-6 shrink-0 place-items-center rounded-full",
                isDone && "bg-m-primary text-white dark:bg-m-primary-glow dark:text-m-base",
                isCurrent && "border border-m-signal",
              )}>
                {isDone && <Check className="size-3.5" strokeWidth={3} />}
                {isCurrent && <span className="size-2 rounded-full bg-m-signal motion-safe:animate-pulse" />}
              </span>
              <span className={cn("font-medium", isCurrent ? "text-m-signal-ink" : "text-m-text")}>{t(step)}</span>
              {isCurrent && <span className="ml-auto font-mint-mono text-[11px] tracking-[0.06em] text-m-signal-ink uppercase">{t("Now")}</span>}
            </li>
          );
        })}
      </ol>
      <div className="mt-5 grid grid-cols-3 border-t border-m-line pt-4.5">
        {([["4", "Letter types"], ["2FA", "On every account"], ["1", "Reference per letter"]] as const).map(([value, label], i) => (
          <div key={label} className={cn(i > 0 && "border-l border-m-line pl-4")}>
            <b className="block text-[26px] font-semibold tracking-[-0.02em]">{value}</b>
            <span className="block text-[12.5px] leading-snug text-m-muted">{t(label)}</span>
          </div>
        ))}
      </div>
    </aside>
  );
}

function Hero({ startHref }: { startHref: string }) {
  const { t } = useI18n();
  const { user } = useSso();
  const [before, after = ""] = t("Every official letter, {highlight} from draft to dispatch.").split("{highlight}");
  return (
    <section aria-labelledby="hero-title" className="relative overflow-hidden border-b border-m-line">
      <GlowField />
      <div className={cn(wrap, "relative grid items-end gap-12 pt-24 pb-22 max-sm:gap-9 max-sm:pt-16 max-sm:pb-14 lg:grid-cols-[1.3fr_1fr]")}>
        <div>
          <span className="mint-label">{t("Letter Management System")}</span>
          <h1 id="hero-title" className="mt-4.5 mb-6 text-[clamp(44px,6.4vw,88px)] leading-[0.98] font-semibold tracking-[-0.045em] text-m-strong">
            {before}<span className="text-m-signal-display">{t("tracked")}</span>{after}
          </h1>
          {user && <p className="mb-1 font-semibold text-m-text">{t("Welcome back, {name}", { name: user.name.split(" ")[0] })}</p>}
          <p className="mb-8.5 max-w-[33em] text-[19.5px] text-m-text-2 max-sm:text-[17px]">
            {t("Draft, sign, route and verify official correspondence between offices and institutions, with every action on the record.")}
          </p>
          <div className="flex flex-wrap gap-3">
            <a href={startHref} className={btnSignal}>
              {user ? t("Go to dashboard") : t("Get started")} <ArrowRight className="size-4" />
            </a>
            <a href="#features" className={btnLine}>{t("Explore features")}</a>
          </div>
        </div>
        <TrackingPanel />
      </div>
    </section>
  );
}

export const cell = "group relative flex min-h-[220px] flex-col overflow-hidden rounded-mint border p-6.5 transition hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-m-signal-ink";

export function GoArrow({ inverted }: { inverted?: boolean }) {
  return (
    <span className={cn(
      "absolute top-5.5 right-5.5 grid size-[38px] place-items-center rounded-full border transition group-hover:border-m-signal group-hover:bg-m-signal group-hover:text-[#1a0d00]",
      inverted ? "border-white/35" : "border-m-line-hi",
    )}>
      <ArrowUpRight className="size-4" />
    </span>
  );
}

function Features({ href }: { href: string }) {
  const { t } = useI18n();
  const [lead, ...rest] = features;
  return (
    <section id="features" aria-labelledby="features-title" className="scroll-mt-[71px] py-26 max-sm:py-16">
      <div className={wrap}>
        <SectionHead id="features-title" label={t("Features")} title={t("Every letter, handled end to end")}>
          {t("Register, send, route and verify official correspondence in one place.")}
        </SectionHead>
        <div className="grid auto-rows-[minmax(220px,auto)] gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {/* Lead cell: deep teal with the letter's route */}
          <Link href={href}
            className={cn(cell, "min-h-[380px] border-transparent bg-[radial-gradient(circle_at_85%_15%,rgba(247,148,29,0.22),transparent_45%),linear-gradient(160deg,var(--m-primary),#0b3240)] text-[#e8f2f4] sm:col-span-2 xl:row-span-2")}>
            <span className="block w-max max-w-full rounded-[10px] bg-black/20 px-3.5 py-2.5 font-mint-mono text-[13px] text-[#9fd2de]">
              {lead.tags.map((tag) => t(tag)).join(" → ")}
            </span>
            <GoArrow inverted />
            <ol className="my-8 grid max-w-md gap-2">
              {trail.map((step, i) => (
                <li key={step} className="flex items-center gap-3 rounded-xl bg-white/[0.07] px-3 py-2.5 text-sm">
                  <span className={cn("grid size-6 place-items-center rounded-full", i < 3 ? "bg-m-signal text-[#1a0d00]" : "border border-dashed border-white/40")}>
                    {i < 3 && <Check className="size-3.5" strokeWidth={3} />}
                  </span>
                  <span className={cn("font-medium", i < 3 ? "text-white" : "text-white/60")}>{t(step)}</span>
                </li>
              ))}
            </ol>
            <h3 className="mt-auto text-[30px] leading-[1.15] font-semibold tracking-[-0.02em]">{t(lead.name)}</h3>
            <p className="mt-2 max-w-[28em] text-[15.5px] text-[#cfe1e5]">{t(lead.text)}</p>
          </Link>

          {rest.map((f) => (
            <Link key={f.name} href={href}
              className={cn(cell, "border-m-line bg-m-base-2 shadow-[0_1px_2px_rgba(21,80,98,0.06)] hover:border-m-line-hi dark:shadow-none")}>
              <span className="pr-11 font-mint-mono text-[12.5px] tracking-[0.06em] text-m-muted uppercase">
                {f.tags.map((tag) => t(tag)).join(" → ")}
              </span>
              <GoArrow />
              <f.icon aria-hidden strokeWidth={1} className="absolute -right-4 -bottom-4 size-32 text-m-primary-hi opacity-15" />
              <h3 className="relative mt-auto mb-2 text-2xl leading-[1.15] font-semibold tracking-[-0.02em]">{t(f.name)}</h3>
              <p className="relative text-[15.5px] text-m-muted">{t(f.text)}</p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

function Workflow({ startHref }: { startHref: string }) {
  const { t } = useI18n();
  const { user } = useSso();
  return (
    <section id="workflow" aria-labelledby="workflow-title" className="scroll-mt-[71px] border-y border-m-line bg-m-base-2 py-26 max-sm:py-16">
      <div className={wrap}>
        <SectionHead id="workflow-title" label={t("How it works")} title={t("From first sign-in to final response, nothing gets lost.")} />
        <ol className="grid border-t border-m-line md:grid-cols-3">
          {steps.map((s, i) => (
            <li key={s.title} className={cn("relative py-8 md:pr-8", i > 0 && "border-t border-m-line md:border-t-0 md:border-l md:pl-8")}>
              <span aria-hidden className="absolute -top-px left-0 h-0.5 w-12 bg-m-signal md:left-auto" />
              <div className="flex items-center justify-between">
                <span className="font-mint-mono text-[13px] tracking-[0.06em] text-m-signal-ink">{String(i + 1).padStart(2, "0")}</span>
                <span className="grid size-11 place-items-center rounded-xl bg-m-chip text-m-label">
                  <s.icon className="size-5" />
                </span>
              </div>
              <h3 className="mt-10 text-2xl leading-[1.15] font-semibold tracking-[-0.02em]">{t(s.title)}</h3>
              <p className="mt-2 text-[15.5px] text-m-muted">{t(s.text)}</p>
            </li>
          ))}
        </ol>
        <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-4 border-t border-m-line pt-8">
          <a href={startHref} className={btnSignal}>
            {user ? t("Go to dashboard") : t("Get started")} <ArrowRight className="size-4" />
          </a>
          <p className="text-m-muted">{t("Sign in with your institution account to open the letter workspace.")}</p>
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  const { t } = useI18n();
  return (
    <footer className="overflow-hidden border-t border-m-line bg-m-base-2 pt-18 pb-8">
      <div className={wrap}>
        <div className="grid gap-10 text-[15px] md:grid-cols-[1.5fr_1fr_1fr]">
          <div>
            <Brand />
            <p className="mt-4 max-w-[26em] text-m-muted">{t("Send, receive and track official correspondence across government organizations.")}</p>
          </div>
          <div>
            <h4 className="mb-3.5 font-mint-mono text-[12.5px] tracking-[0.06em] text-m-muted uppercase">{t("System")}</h4>
            <ul className="grid gap-2.5 text-m-text-2">
              {nav.map((n) => <li key={n.href}><a href={n.href} className="hover:text-m-signal-ink">{t(n.label)}</a></li>)}
              <li><a href={BDMS_URL} className="hover:text-m-signal-ink">{t("Sign in")}</a></li>
            </ul>
          </div>
          <div>
            <h4 className="mb-3.5 font-mint-mono text-[12.5px] tracking-[0.06em] text-m-muted uppercase">{t("Support")}</h4>
            <ul className="grid gap-2.5 text-m-text-2">
              <li className="flex items-center gap-2"><MapPin className="size-4 text-m-muted" /> {t("Addis Ababa, Ethiopia")}</li>
              <li className="flex items-center gap-2">
                <Mail className="size-4 text-m-muted" /> <a href={`mailto:${SUPPORT_EMAIL}`} className="hover:text-m-signal-ink">{SUPPORT_EMAIL}</a>
              </li>
            </ul>
          </div>
        </div>
        <div className="mt-14 flex flex-wrap justify-between gap-4 border-t border-m-line pt-5 font-mint-mono text-[12px] tracking-[0.04em] text-m-muted max-sm:text-[10px]">
          <span>{t("© 2026 {org}. All rights reserved.", { org: t("Ministry of Innovation and Technology") })}</span>
          <span className="flex flex-wrap gap-5">
            <a href="#" className="hover:text-m-signal-ink">{t("Privacy policy")}</a>
            <a href="#" className="hover:text-m-signal-ink">{t("Terms of use")}</a>
            <a href="#" className="hover:text-m-signal-ink">{t("Accessibility")}</a>
          </span>
        </div>
      </div>
    </footer>
  );
}

/* ───────────── Page ───────────── */

export function PortalView() {
  const { user } = useSso();
  const href = lettersHref(Boolean(user));
  const startHref = user ? href : BDMS_URL;
  return (
    <div className="mint flex min-h-svh flex-1 flex-col bg-m-base text-[16.5px] leading-[1.6] text-m-text">
      <Header />
      <main className="flex-1">
        <Hero startHref={startHref} />
        <Features href={href} />
        <Workflow startHref={startHref} />
      </main>
      <Footer />
    </div>
  );
}
