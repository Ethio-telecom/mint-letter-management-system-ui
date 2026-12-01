"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, BadgeCheck, Check, Hash, History, KeyRound, LogIn, LogOut, Mail, Moon, Sun, type LucideIcon } from "lucide-react";
import { useTheme } from "next-themes";
import {
  DropdownMenu, DropdownMenuContent, DropdownMenuGroup, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { BDMS_URL, SUPPORT_EMAIL, features, lettersHref, steps, trail } from "@/components/portal-view";
import { getTenantData } from "@/lib/data";
import { useI18n, type Locale, type TranslationKey } from "@/lib/i18n";
import { useSso } from "@/lib/sso";
import { cn } from "@/lib/utils";

/* Design 5 · Civic — government-portal layout: two-row header, deep-teal hero with a letter register, facts strip,
   chart cards, icon tiles and a services row. App brand teal/orange with serif headings. */

const wrap = "mx-auto w-full max-w-[1200px] px-5 sm:px-8";
const serif = "font-g-serif tracking-[-0.01em]";

const nav: { href: string; label: TranslationKey }[] = [
  { href: "#activity", label: "Letter activity" },
  { href: "#features", label: "Features" },
  { href: "#workflow", label: "How it works" },
];

/* ───────────── Header ───────────── */

function Header() {
  const { t, locale, setLocale } = useI18n();
  const { user, signOut } = useSso();
  const { resolvedTheme, setTheme } = useTheme();
  const langs: { value: Locale; label: string }[] = [{ value: "am", label: "አማርኛ" }, { value: "en", label: "English" }];
  return (
    <header className="sticky top-0 z-50 border-b border-g-line bg-g-card/95 backdrop-blur">
      <div className={cn(wrap, "flex h-[76px] items-center gap-4")}>
        <Link href="/" className="flex min-w-0 items-center gap-3.5">
          <Image src="/logo.png" alt="" width={44} height={44} className="size-11 shrink-0 object-contain" priority />
          <span aria-hidden className="h-9 w-px bg-g-line max-sm:hidden" />
          <span className="flex min-w-0 flex-col gap-0.5">
            <b className="text-[15px] leading-5 font-semibold whitespace-nowrap text-g-text max-sm:text-[13px]">{t("Letter Management System")}</b>
            <small className="truncate text-[11px] leading-4 tracking-[0.06em] text-g-muted uppercase max-sm:hidden">
              {t("Ministry of Innovation and Technology")}
            </small>
          </span>
        </Link>
        <div className="ml-auto flex items-center gap-3">
          <div role="group" aria-label={t("Change language")} className="flex items-center text-[14px] max-sm:hidden">
            {langs.map((l, i) => (
              <span key={l.value} className="flex items-center">
                {i > 0 && <span aria-hidden className="mx-2.5 h-5 w-px bg-g-line" />}
                <button type="button" onClick={() => setLocale(l.value)} aria-pressed={locale === l.value}
                  className={cn("cursor-pointer font-medium", locale === l.value ? "text-g-green" : "text-g-muted hover:text-g-green")}>
                  {l.label}
                </button>
              </span>
            ))}
          </div>
          <span aria-hidden className="h-6 w-px bg-g-line max-sm:hidden" />
          <button type="button" aria-label={t("Toggle theme")} onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
            className="grid size-9 cursor-pointer place-items-center rounded-md text-g-text hover:bg-g-mint">
            <Sun className="size-5 dark:hidden" />
            <Moon className="hidden size-5 dark:block" />
          </button>
          {user ? (
            <DropdownMenu>
              <DropdownMenuTrigger className="flex cursor-pointer items-center gap-2 rounded-md border border-g-line py-1 pr-3 pl-1 text-sm hover:bg-g-mint">
                <span className="flex size-8 items-center justify-center rounded bg-g-green text-xs font-semibold text-white">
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
                <DropdownMenuItem onClick={signOut}><LogOut /> {t("Log out of all modules")}</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          ) : (
            <a href={BDMS_URL}
              className="inline-flex items-center gap-2 rounded-md bg-g-green px-5 py-2 text-[15px] font-semibold text-white transition hover:bg-g-green-hi focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-g-green dark:text-[#06222a]">
              <LogIn className="size-4" /> {t("Sign in")}
            </a>
          )}
        </div>
      </div>
      <nav className="border-t border-g-line max-md:hidden">
        <ul className={cn(wrap, "grid grid-cols-3")}>
          {nav.map((n, i) => (
            <li key={n.href} className={cn("flex", i > 0 && "border-l border-g-line")}>
              <a href={n.href} className="my-2 w-full py-1.5 text-center text-[15px] font-medium text-g-text transition-colors hover:text-g-green">
                {t(n.label)}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}

/* ───────────── Hero ───────────── */

const heroLetters = getTenantData("mint").letters.slice(0, 4);
const statusChip = "rounded px-2 py-0.5 text-[11px] font-semibold tracking-wide uppercase";

/** Letter register card: the selected letter with its route, then the next letters in the queue. */
function RegisterCard() {
  const { t, tv } = useI18n();
  const [selected, ...queue] = heroLetters;
  const done = 3;
  return (
    <div className="relative">
      <div className="overflow-hidden rounded-xl border border-g-line bg-white text-[#0f2a33] shadow-[0_30px_60px_-30px_rgba(15,42,51,0.35)] dark:border-white/10 dark:shadow-[0_40px_80px_-30px_rgba(0,0,0,0.65)] dark:bg-[#11252c] dark:text-[#e6f0f2]">
        <div className="flex items-center gap-3 border-b border-g-line px-5 py-3.5">
          <span className="flex gap-1.5" aria-hidden>
            {[0, 1, 2].map((i) => <span key={i} className="size-2.5 rounded-full bg-g-line" />)}
          </span>
          <span className="text-[13px] font-semibold">{t("Letter register")}</span>
          <span className="ml-auto flex items-center gap-1.5 text-[12px] font-semibold text-g-accent">
            <span className="size-2 rounded-full bg-g-accent motion-safe:animate-pulse" /> {t("Letter in transit")}
          </span>
        </div>

        <div className="border-b border-g-line bg-g-mint/60 px-5 py-5">
          <div className="flex items-center justify-between gap-3 text-[12px] font-semibold tracking-wide text-g-muted uppercase">
            <span>{selected.reference}</span>
            <span className={cn(statusChip, "bg-g-accent/15 text-[#a8630f] dark:text-g-accent")}>{t(trail[done])}</span>
          </div>
          <p className="mt-2 font-g-serif text-[19px] leading-snug font-semibold">{selected.subject}</p>
          <p className="mt-1 truncate text-[13px] text-g-muted">{selected.sender} → {selected.recipient}</p>
          <ol className="mt-5 grid grid-cols-4">
            {trail.map((step, i) => (
              <li key={step} className="relative flex flex-col items-center gap-2 text-center">
                {i > 0 && <span aria-hidden className={cn("absolute top-3 right-1/2 h-0.5 w-full", i <= done ? "bg-g-green" : "bg-g-line")} />}
                <span className={cn(
                  "relative grid size-6 place-items-center rounded-full",
                  i < done && "bg-g-green text-white dark:text-[#06222a]",
                  i === done && "border-2 border-g-accent bg-white dark:bg-[#11252c]",
                  i > done && "border-2 border-g-line bg-white",
                )}>
                  {i < done && <Check className="size-3.5" strokeWidth={3} />}
                  {i === done && <span className="size-2 rounded-full bg-g-accent" />}
                </span>
                <span className={cn("text-[12px] font-medium", i === done ? "text-[#a8630f] dark:text-g-accent" : "text-g-muted")}>{t(step)}</span>
              </li>
            ))}
          </ol>
        </div>

        <ul>
          {queue.map((l) => (
            <li key={l.id} className="flex items-center gap-4 border-b border-g-line px-5 py-3 last:border-0">
              <span className="w-[5.5rem] shrink-0 text-[12px] font-semibold text-g-green">{l.reference}</span>
              <span className="min-w-0 flex-1 truncate text-[14px]">{l.subject}</span>
              <span className={cn(statusChip, "shrink-0 bg-g-mint text-g-green")}>{tv(l.status)}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="absolute -top-12 left-4 flex items-center gap-2 rounded-full border border-g-line bg-white py-1.5 pr-4 pl-1.5 text-[13px] font-semibold text-[#0f2a33] shadow-lg max-sm:hidden dark:border-transparent dark:shadow-xl">
        <span className="grid size-7 place-items-center rounded-full bg-[#e3eff2] text-[#185969]"><BadgeCheck className="size-4" /></span>
        {t("Reference verified")}
      </div>
    </div>
  );
}

function Hero({ startHref }: { startHref: string }) {
  const { t } = useI18n();
  const { user } = useSso();
  const [before, after = ""] = t("Every official letter, {highlight} from draft to dispatch.").split("{highlight}");
  const assurances: TranslationKey[] = ["Two-step verification", "Role-based access control", "Full audit trail"];
  return (
    <section aria-labelledby="hero-title" className="relative overflow-hidden border-b border-g-line bg-[linear-gradient(180deg,#eef5f7,#f8faf9)] text-g-text dark:border-transparent dark:bg-none dark:bg-g-navy dark:text-white">
      <div aria-hidden className="absolute -top-40 right-[-10%] size-[46rem] rounded-full bg-[radial-gradient(circle,rgba(24,89,105,0.14),transparent_65%)] dark:bg-[radial-gradient(circle,rgba(31,111,130,0.55),transparent_65%)]" />
      <div aria-hidden className="absolute -bottom-48 left-[-8%] size-[30rem] rounded-full bg-[radial-gradient(circle,rgba(232,158,74,0.14),transparent_65%)] dark:bg-[radial-gradient(circle,rgba(232,158,74,0.16),transparent_65%)]" />
      <div aria-hidden className="absolute inset-0 bg-[linear-gradient(rgba(24,89,105,0.07)_1px,transparent_1px),linear-gradient(90deg,rgba(24,89,105,0.07)_1px,transparent_1px)] dark:bg-[linear-gradient(rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.05)_1px,transparent_1px)] [background-size:44px_44px] [mask-image:radial-gradient(ellipse_70%_80%_at_70%_40%,#000,transparent)]" />

      <div className={cn(wrap, "relative grid items-center gap-14 pt-16 pb-28 sm:pt-20 lg:grid-cols-[1.05fr_1fr] lg:pb-32")}>
        <div>
          <span className="inline-flex items-center gap-2 rounded-full border border-g-line bg-g-card px-3.5 py-1 text-[13px] font-medium text-g-text shadow-sm dark:border-white/15 dark:bg-white/5 dark:text-white/85 dark:shadow-none">
            <span className="size-2 rounded-full bg-g-accent" /> {t("Letter Management System")}
          </span>
          <h1 id="hero-title" className={cn(serif, "mt-6 text-[clamp(40px,5.2vw,68px)] leading-[1.05] font-semibold text-balance")}>
            {before}
            <span className="relative whitespace-nowrap text-[#b8691a] dark:text-g-accent">
              {t("tracked")}
              <svg aria-hidden viewBox="0 0 200 12" preserveAspectRatio="none" className="absolute -bottom-1.5 left-0 h-2.5 w-full text-g-accent/50">
                <path d="M2 9 Q100 -1 198 7" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
              </svg>
            </span>
            {after}
          </h1>
          {user && <p className="mt-6 font-semibold text-g-text dark:text-white/90">{t("Welcome back, {name}", { name: user.name.split(" ")[0] })}</p>}
          <p className="mt-6 max-w-[32em] text-[18px] leading-relaxed text-g-muted dark:text-white/75">
            {t("Draft, sign, route and verify official correspondence between offices and institutions, with every action on the record.")}
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <a href={startHref}
              className="inline-flex items-center gap-2 rounded-md bg-g-accent px-7 py-3 text-[16px] font-semibold text-[#2a1600] shadow-[0_12px_30px_-12px_rgba(232,158,74,0.8)] transition hover:-translate-y-px hover:brightness-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-g-green dark:focus-visible:outline-white">
              {user ? t("Go to dashboard") : t("Get started")} <ArrowRight className="size-4" />
            </a>
            <a href="#features" className="inline-flex items-center rounded-md border border-g-green/30 bg-g-card px-7 py-3 text-[16px] font-semibold text-g-green transition hover:bg-g-mint dark:border-white/25 dark:bg-transparent dark:text-white dark:hover:bg-white/10">
              {t("Explore features")}
            </a>
          </div>
          <ul className="mt-10 flex flex-wrap gap-x-6 gap-y-3 border-t border-g-line pt-6 text-[14px] text-g-text dark:border-white/10 dark:text-white/80">
            {assurances.map((a) => (
              <li key={a} className="flex items-center gap-2">
                <span className="grid size-5 place-items-center rounded-full bg-g-mint text-g-green dark:bg-white/10 dark:text-[#6cc6d5]"><Check className="size-3" strokeWidth={3} /></span>
                {t(a)}
              </li>
            ))}
          </ul>
        </div>
        <RegisterCard />
      </div>
    </section>
  );
}

/** Three quick facts on a card that overlaps the bottom of the hero. */
function Facts() {
  const { t } = useI18n();
  const facts: { icon: LucideIcon; value: string; label: TranslationKey }[] = [
    { icon: Mail, value: "4", label: "Letter types" },
    { icon: KeyRound, value: "2FA", label: "On every account" },
    { icon: Hash, value: "1", label: "Reference per letter" },
  ];
  return (
    <div className={cn(wrap, "relative z-10 -mt-14")}>
      <ul className="grid overflow-hidden rounded-xl border border-g-line bg-g-card shadow-[0_24px_50px_-28px_rgba(15,42,51,0.45)] sm:grid-cols-3">
        {facts.map((f, i) => (
          <li key={f.label} className={cn("flex items-center gap-4 px-6 py-5", i > 0 && "border-g-line max-sm:border-t sm:border-l")}>
            <span className="grid size-12 shrink-0 place-items-center rounded-lg bg-g-mint text-g-green"><f.icon className="size-5" /></span>
            <span>
              <span className={cn(serif, "block text-[28px] leading-none font-semibold")}>{f.value}</span>
              <span className="mt-1 block text-[14px] text-g-muted">{t(f.label)}</span>
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

/* ───────────── Letter activity (chart cards) ───────────── */

const area = "M0 70 C 30 62, 50 50, 80 52 S 130 30, 160 34 S 200 14, 220 8 L 220 90 L 0 90 Z";

function ChartArt({ kind }: { kind: number }) {
  if (kind === 0)
    return (
      <svg viewBox="0 0 220 90" className="h-24 w-full" aria-hidden>
        <path d="M0 78 C 40 74, 70 64, 110 66 S 180 50, 220 44 L 220 90 L 0 90 Z" className="fill-g-mint-hi" />
        <path d={area} className="fill-g-green/60" />
      </svg>
    );
  if (kind === 1)
    return (
      <svg viewBox="0 0 220 90" className="h-24 w-full" aria-hidden>
        {[22, 34, 44, 56, 70, 86].map((h, i) => (
          <rect key={i} x={i * 36 + 4} y={90 - h} width="26" height={h} rx="3" className={i === 5 ? "fill-g-green" : "fill-g-green/45"} />
        ))}
      </svg>
    );
  if (kind === 2)
    return (
      <svg viewBox="0 0 220 90" className="h-24 w-full" aria-hidden>
        <circle cx="110" cy="45" r="32" fill="none" strokeWidth="18" className="stroke-g-mint-hi" />
        <circle cx="110" cy="45" r="32" fill="none" strokeWidth="18" strokeDasharray="140 201" transform="rotate(-90 110 45)" className="stroke-g-green" />
      </svg>
    );
  const pts = [[6, 80], [44, 72], [86, 60], [130, 56], [172, 44], [214, 26]];
  return (
    <svg viewBox="0 0 220 90" className="h-24 w-full" aria-hidden>
      <path d={`M${pts.map((p) => p.join(" ")).join(" L ")} L 214 90 L 6 90 Z`} className="fill-g-mint-hi" />
      <polyline points={pts.map((p) => p.join(",")).join(" ")} fill="none" strokeWidth="2.5" className="stroke-g-green" />
      {pts.map(([x, y]) => <circle key={x} cx={x} cy={y} r="4" className="fill-g-green" />)}
    </svg>
  );
}

function Activity() {
  const { t } = useI18n();
  const cards = features.slice(0, 4);
  return (
    <section id="activity" aria-labelledby="activity-title" className="scroll-mt-[136px] py-14">
      <div className={wrap}>
        <h2 id="activity-title" className={cn(serif, "text-[clamp(28px,3vw,40px)] font-semibold")}>{t("Letter activity")}</h2>
        <p className="text-g-muted">{t("Illustrative data")}</p>
        <ul className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {cards.map((f, i) => (
            <li key={f.name} className="rounded-lg border border-g-line bg-g-card p-5">
              <p className={cn(serif, "text-[19px] font-semibold")}>{t(f.name)}</p>
              <p className="text-[13px] text-g-muted italic">{t("Illustrative data")}</p>
              <div className="mt-3"><ChartArt kind={i} /></div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ───────────── Feature tiles ───────────── */

function Tiles({ href }: { href: string }) {
  const { t } = useI18n();
  const tiles = [...features.map((f) => ({ name: f.name, icon: f.icon })), { name: "Full audit trail" as TranslationKey, icon: History }];
  return (
    <section id="features" aria-labelledby="features-title" className="scroll-mt-[136px] pb-14">
      <div className={cn(wrap, "border-t border-g-line pt-12")}>
        <h2 id="features-title" className={cn(serif, "text-[clamp(28px,3vw,40px)] font-semibold")}>{t("Every letter, handled end to end")}</h2>
        <ul className="mt-7 grid grid-cols-2 gap-4 md:grid-cols-3">
          {tiles.map((tile) => (
            <li key={tile.name}>
              <Link href={href} className="flex h-full flex-col items-center justify-center gap-4 rounded-lg border border-g-line bg-g-card px-4 py-8 text-center shadow-[0_2px_0_var(--g-line)] transition hover:-translate-y-0.5 hover:border-g-green/40">
                <tile.icon className="size-12 text-g-green" strokeWidth={1.4} />
                <span className={cn(serif, "text-[20px] leading-tight font-semibold")}>{t(tile.name)}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ───────────── How it works (services row) ───────────── */

function Workflow({ startHref }: { startHref: string }) {
  const { t } = useI18n();
  return (
    <section id="workflow" aria-labelledby="workflow-title" className="scroll-mt-[136px] pb-12">
      <div className={cn(wrap, "border-t border-g-line pt-12")}>
        <h2 id="workflow-title" className={cn(serif, "text-[clamp(28px,3vw,40px)] font-semibold")}>{t("How it works")}</h2>
        <ol className="mt-6 grid md:grid-cols-3">
          {steps.map((s, i) => (
            <li key={s.title} className={cn("py-3 md:px-6", i > 0 && "max-md:border-t md:border-l", "border-g-line", i === 0 && "md:pl-0")}>
              <a href={startHref} className="group flex items-center gap-4">
                <span className="grid size-14 shrink-0 place-items-center rounded-lg bg-g-mint text-g-green">
                  <s.icon className="size-6" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className={cn(serif, "block text-[19px] leading-tight font-semibold")}>{t(s.title)}</span>
                  <span className="mt-0.5 line-clamp-2 block text-[14px] text-g-muted">{t(s.text)}</span>
                </span>
                <ArrowRight className="size-5 shrink-0 transition group-hover:translate-x-1 group-hover:text-g-green" />
              </a>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function Footer() {
  const { t } = useI18n();
  return (
    <footer className="bg-g-navy text-white">
      <div className={cn(wrap, "flex flex-wrap items-center justify-between gap-5 py-6")}>
        <span className={cn(serif, "text-[28px] font-bold")}>MInT</span>
        <span className="text-[13px] text-white/60">{t("© 2026 {org}. All rights reserved.", { org: t("Ministry of Innovation and Technology") })}</span>
        <ul className="flex flex-wrap items-center gap-x-4 gap-y-2 text-[15px] text-white/85">
          <li><a href={`mailto:${SUPPORT_EMAIL}`} className="hover:text-white">{t("Support")}</a></li>
          <li aria-hidden className="text-white/40">•</li>
          <li><a href="#" className="hover:text-white">{t("Accessibility")}</a></li>
          <li aria-hidden className="text-white/40">•</li>
          <li><a href="#" className="hover:text-white">{t("Privacy policy")}</a></li>
        </ul>
      </div>
    </footer>
  );
}

export function DesignCivic() {
  const { user } = useSso();
  const href = lettersHref(Boolean(user));
  return (
    <div className="civic flex min-h-svh flex-1 flex-col bg-g-bg text-[16px] leading-[1.55] text-g-text">
      <Header />
      <main className="flex-1">
        <Hero startHref={user ? href : BDMS_URL} />
        <Facts />
        <Activity />
        <Tiles href={href} />
        <Workflow startHref={user ? href : BDMS_URL} />
      </main>
      <Footer />
    </div>
  );
}
