"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState, type ReactNode } from "react";
import {
  ArrowRight, ArrowUpRight, Building2, Check, ChevronRight, CheckCircle2, FileText, Fingerprint, Inbox, KeyRound, LayoutGrid,
  Lock, LogIn, LogOut, Mail, MapPin, Route, ScanSearch, Send, ShieldCheck, StickyNote, UserCog,
  type LucideIcon,
} from "lucide-react";
import { LanguageSwitcher } from "@/components/language-switcher";
import { ThemeToggle } from "@/components/theme-toggle";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu, DropdownMenuContent, DropdownMenuGroup, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { cn } from "@/lib/utils";
import { useI18n, type TranslationKey } from "@/lib/i18n";
import { useSso } from "@/lib/sso";
import { tenants } from "@/lib/tenant";

type LetterService = {
  name: TranslationKey;
  text: TranslationKey;
  /** Workflow steps shown as chips on the card. */
  tags: TranslationKey[];
  icon: LucideIcon;
};

const services: LetterService[] = [
  { name: "Outgoing letters", text: "Draft, approve, sign and dispatch official letters to other institutions.", tags: ["Draft", "Sign", "Dispatch"], icon: Send },
  { name: "Incoming letters", text: "Register letters received from other institutions and route them to the right office.", tags: ["Register", "Route", "Reply"], icon: Inbox },
  { name: "Internal letters", text: "Exchange letters between departments and offices within your institution.", tags: ["Create", "Route", "Acknowledge"], icon: Building2 },
  { name: "Memos", text: "Share memos across offices and see who has acted on them.", tags: ["Share", "Read", "Act"], icon: StickyNote },
  { name: "Tracking & verification", text: "See who holds every letter and confirm its authenticity by reference number.", tags: ["Track", "Verify"], icon: ScanSearch },
];

/** Mock tabs in the hero workspace. */
const mockTabs: { name: TranslationKey; icon: LucideIcon }[] = [
  { name: "Incoming letters", icon: Inbox },
  { name: "Outgoing letters", icon: Send },
  { name: "Internal letters", icon: Building2 },
  { name: "Memos", icon: StickyNote },
];

const steps: { icon: LucideIcon; title: TranslationKey; text: TranslationKey }[] = [
  { icon: Fingerprint, title: "Sign in once", text: "One Keycloak account with 2FA opens every service you are allowed to use." },
  { icon: LayoutGrid, title: "Pick up where work is waiting", text: "Each role sees what needs attention now — letters, visitors or cases." },
  { icon: Route, title: "Close the loop with a full trail", text: "Every action is recorded, so decisions stay visible and accountable." },
];

const nav: { href: string; label: TranslationKey }[] = [
  { href: "#services", label: "Services" },
  { href: "#how", label: "How it works" },
];

const SUPPORT_EMAIL = "support@gdop.gov.et";
const GOLD = "#f2b705";

function signInHref(next?: string) {
  return next ? `/sign-in?next=${encodeURIComponent(next)}` : "/sign-in";
}

/** The letter system: straight in with a session, via SSO sign-in without one. */
function lettersHref(signedIn: boolean) {
  return signedIn ? "/dashboard" : signInHref("/login");
}

/* ───────────── Small pieces ───────────── */

/** Thin green-yellow-red band, the national colours. */
function FlagStripe({ className }: { className?: string }) {
  return (
    <div aria-hidden className={cn("flex h-1", className)}>
      <span className="flex-1 bg-[#078930]" />
      <span className="flex-1 bg-[#fcdd09]" />
      <span className="flex-1 bg-[#da121a]" />
    </div>
  );
}

function Kicker({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <p className={cn("flex items-center gap-3 text-xs font-semibold tracking-[0.16em] text-primary uppercase", className)}>
      <span aria-hidden className="h-0.5 w-8 bg-primary" />
      {children}
    </p>
  );
}

function SectionHeading({ kicker, title, text }: { kicker: ReactNode; title: ReactNode; text?: ReactNode }) {
  return (
    <div className="max-w-2xl">
      <Kicker>{kicker}</Kicker>
      <h2 className="mt-4 text-3xl font-semibold tracking-tight text-balance sm:text-4xl">{title}</h2>
      {text && <p className="mt-3 text-lg text-muted-foreground">{text}</p>}
    </div>
  );
}

/* ───────────── Hero product mock ───────────── */

const received = [22, 30, 26, 38, 34, 48, 44, 56, 50, 62, 58, 70];
const dispatched = [12, 18, 20, 24, 30, 28, 36, 40, 44, 42, 52, 58];

function toPath(series: number[], max = 80) {
  return series.map((v, i) => `${i ? "L" : "M"}${(i / (series.length - 1)) * 100},${100 - (v / max) * 100}`).join(" ");
}

const recent: { title: TranslationKey; from: TranslationKey; status: TranslationKey; tone: string }[] = [
  { title: "Budget clarification request", from: "Finance Department", status: "In review", tone: "bg-sky-500/12 text-sky-700 dark:text-sky-300" },
  { title: "Inter-agency meeting minutes", from: "Policy Unit", status: "Routed", tone: "bg-violet-500/12 text-violet-700 dark:text-violet-300" },
  { title: "Infrastructure project update", from: "Operations", status: "New", tone: "bg-emerald-500/12 text-emerald-700 dark:text-emerald-300" },
];

function WorkspaceMock() {
  const { t } = useI18n();
  const r = toPath(received);
  const d = toPath(dispatched);
  return (
    <div className="overflow-hidden rounded-lg border bg-card shadow-[0_24px_60px_-24px_rgb(10_38_71/0.35)]">
      <div className="flex items-center justify-between bg-[#0a2647] px-4 py-2.5 text-white">
        <div className="flex items-center gap-2 text-xs font-semibold">
          <span className="flex size-5 items-center justify-center rounded-sm bg-white/15"><LayoutGrid className="size-3" /></span>
          {t("Workspace")}
        </div>
        <span className="flex items-center gap-1.5 font-mono text-[10px] text-white/60"><Lock className="size-2.5" /> oneoffice.gdop.gov.et</span>
      </div>
      <div className="flex gap-5 overflow-hidden border-b px-4 text-xs">
        {mockTabs.map((tab, i) => (
          <span key={tab.name} className={cn("flex shrink-0 items-center gap-1.5 py-2.5", i === 0 ? "border-b-2 border-primary font-semibold text-foreground" : "text-muted-foreground")}>
            <tab.icon className="size-3.5" />
            {t(tab.name)}
          </span>
        ))}
      </div>

      <div className="space-y-3 bg-muted/30 p-4">
        <div className="grid grid-cols-3 gap-2.5">
          {([["128", "Letters in", "+12%", Mail], ["24", "Awaiting action", "8", FileText], ["92%", "On-time response", "+4%", CheckCircle2]] as const).map(([v, l, delta, Icon]) => (
            <div key={l} className="rounded-md border bg-card p-3">
              <div className="flex items-center justify-between">
                <p className="text-xl font-semibold tracking-tight tabular-nums">{v}</p>
                <Icon className="size-4 text-muted-foreground" />
              </div>
              <p className="mt-0.5 truncate text-[11px] text-muted-foreground">{t(l)}</p>
              <p className="mt-1 truncate text-[11px] font-medium text-emerald-700 dark:text-emerald-400">{delta} <span className="font-normal text-muted-foreground">{t("this week")}</span></p>
            </div>
          ))}
        </div>

        <div className="grid gap-3 sm:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)]">
          <div className="rounded-md border bg-card p-3">
            <div className="mb-2 flex items-center justify-between text-[11px]">
              <span className="font-semibold">{t("Activity")}</span>
              <span className="flex gap-2.5 text-muted-foreground">
                <span className="flex items-center gap-1"><span className="size-1.5 bg-primary" />{t("Received")}</span>
                <span className="flex items-center gap-1"><span className="size-1.5" style={{ backgroundColor: GOLD }} />{t("Dispatched")}</span>
              </span>
            </div>
            <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="h-28 w-full overflow-visible" aria-hidden>
              <defs>
                <linearGradient id="mock-fill" x1="0" x2="0" y1="0" y2="1">
                  <stop offset="0%" stopColor="var(--primary)" stopOpacity="0.18" />
                  <stop offset="100%" stopColor="var(--primary)" stopOpacity="0" />
                </linearGradient>
              </defs>
              {[25, 50, 75].map((y) => <line key={y} x1="0" x2="100" y1={y} y2={y} stroke="var(--border)" vectorEffect="non-scaling-stroke" />)}
              <path d={`${r} L100,100 L0,100 Z`} fill="url(#mock-fill)" />
              <path d={d} fill="none" stroke={GOLD} strokeWidth="2" vectorEffect="non-scaling-stroke" strokeLinejoin="round" />
              <path d={r} fill="none" stroke="var(--primary)" strokeWidth="2" vectorEffect="non-scaling-stroke" strokeLinejoin="round" />
            </svg>
          </div>

          <div className="hidden rounded-md border bg-card p-3 sm:block">
            <p className="mb-1 text-[11px] font-semibold">{t("Recent letters")}</p>
            <ul className="divide-y">
              {recent.map((item) => (
                <li key={item.title} className="flex items-center gap-2 py-2">
                  <FileText className="size-3.5 shrink-0 text-muted-foreground" />
                  <span className="min-w-0 flex-1 leading-tight">
                    <span className="block truncate text-[11px] font-medium">{t(item.title)}</span>
                    <span className="block truncate text-[10px] text-muted-foreground">{t(item.from)}</span>
                  </span>
                  <span className={cn("shrink-0 rounded-sm px-1.5 py-0.5 text-[9px] font-semibold", item.tone)}>{t(item.status)}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ───────────── Letter service cards ───────────── */

function Tags({ svc, inverted }: { svc: LetterService; inverted?: boolean }) {
  const { t } = useI18n();
  return (
    <div className="flex flex-wrap items-center gap-1.5">
      {svc.tags.map((tag, i) => (
        <span key={tag} className="flex items-center gap-1.5">
          {i > 0 && <ChevronRight className={cn("size-3", inverted ? "text-white/40" : "text-muted-foreground/60")} />}
          <span className={cn("rounded-sm px-2 py-0.5 text-xs font-medium", inverted ? "bg-white/10 text-white/90" : "bg-muted text-foreground/80")}>{t(tag)}</span>
        </span>
      ))}
    </div>
  );
}

const trail: TranslationKey[] = ["Draft", "Approved", "Signed", "Dispatched"];

/** The lead service: a solid navy card with the letter's route. */
function FeatureCard({ svc, href }: { svc: LetterService; href: string }) {
  const { t } = useI18n();
  return (
    <Link href={href}
      className="group relative flex flex-col overflow-hidden rounded-lg bg-[#0a2647] p-8 text-white transition hover:bg-[#0c2d55] focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:outline-none lg:row-span-2 dark:bg-[#0d2547] dark:hover:bg-[#10305a]">
      <div aria-hidden className="absolute -top-20 -right-20 size-64 rounded-full border-[2.5rem] border-white/[0.04]" />
      <div className="relative flex items-start justify-between">
        <span className="flex size-12 items-center justify-center rounded-md bg-white/10 text-[#fcdd09]">
          <svc.icon className="size-5" />
        </span>
        <span className="flex size-9 items-center justify-center rounded-md border border-white/15 text-white/70 transition group-hover:border-white/40 group-hover:text-white">
          <ArrowUpRight className="size-4" />
        </span>
      </div>
      <h3 className="relative mt-8 text-2xl font-semibold tracking-tight">{t(svc.name)}</h3>
      <p className="relative mt-2 text-white/70">{t(svc.text)}</p>

      <ol className="relative my-8 grid gap-2.5">
        {trail.map((step, i) => (
          <li key={step} className="flex items-center gap-3 rounded-md bg-white/[0.06] px-3 py-2.5 text-sm">
            <span className={cn("flex size-6 items-center justify-center rounded-full", i < 3 ? "bg-[#fcdd09] text-[#0a2647]" : "border border-dashed border-white/40")}>
              {i < 3 && <Check className="size-3.5" />}
            </span>
            <span className={cn("font-medium", i < 3 ? "text-white" : "text-white/60")}>{t(step)}</span>
          </li>
        ))}
      </ol>

      <div className="relative mt-auto">
        <Tags svc={svc} inverted />
      </div>
    </Link>
  );
}

function ServiceCard({ svc, href }: { svc: LetterService; href: string }) {
  const { t } = useI18n();
  return (
    <Link href={href}
      className="group flex flex-col rounded-lg border bg-card p-7 transition hover:border-primary/40 hover:shadow-[0_12px_32px_-16px_rgb(10_38_71/0.25)] focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none">
      <div className="flex items-start justify-between">
        <span className="flex size-11 items-center justify-center rounded-md bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
          <svc.icon className="size-5" />
        </span>
        <ArrowUpRight className="size-4 text-muted-foreground transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary" />
      </div>
      <h3 className="mt-6 text-lg leading-snug font-semibold tracking-tight">{t(svc.name)}</h3>
      <p className="mt-1.5 flex-1 text-sm leading-relaxed text-muted-foreground">{t(svc.text)}</p>
      <div className="mt-6 border-t pt-4">
        <Tags svc={svc} />
      </div>
    </Link>
  );
}

/* ───────────── Institution strip ───────────── */

/** One endless row: the list is repeated to fill wide screens, then doubled so the loop is seamless. */
function InstitutionRow() {
  const { t } = useI18n();
  const group = Array.from({ length: Math.max(2, Math.ceil(8 / tenants.length)) }, () => tenants).flat();
  return (
    <div className="group/row flex overflow-hidden">
      {[0, 1].map((copy) => (
        <ul key={copy} aria-hidden={copy === 1 || undefined}
          className="flex shrink-0 animate-marquee motion-reduce:animate-none group-hover/row:[animation-play-state:paused]">
          {group.map((org, i) => (
            <li key={`${org.id}-${i}`} className="flex shrink-0 items-center gap-2.5 py-3 pl-8">
              <Image src={org.logo} alt="" width={28} height={28} className="size-7 shrink-0 object-contain" />
              <span className="text-sm font-medium whitespace-nowrap">{t(org.name)}</span>
              <span aria-hidden className="ml-5 size-1.5 shrink-0 rotate-45 bg-primary/40" />
            </li>
          ))}
        </ul>
      ))}
    </div>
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
      // A thin band just below the sticky header decides which section is "current".
      { rootMargin: "-30% 0px -60% 0px" },
    );
    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [key]);
  return active;
}

/* ───────────── Page ───────────── */

export function PortalView() {
  const { t } = useI18n();
  const { user, signOut } = useSso();
  const href = lettersHref(Boolean(user));
  const [feature, ...rest] = services;
  const active = useActiveSection(nav.map((n) => n.href.slice(1)));

  return (
    <div className="brand-gdop flex min-h-svh flex-1 flex-col bg-background">
      {/* Government banner */}
      <div className="bg-[#0a2647] text-white">
        <div className="mx-auto flex h-9 max-w-7xl items-center justify-between gap-4 px-4 text-xs sm:px-6">
          <span className="flex min-w-0 items-center gap-2 text-white/80">
            <ShieldCheck className="size-3.5 shrink-0 text-[#fcdd09]" />
            <span className="truncate">{t("An official platform of the Government of Ethiopia")}</span>
          </span>
          <a href={`mailto:${SUPPORT_EMAIL}`} className="hidden shrink-0 items-center gap-1.5 text-white/70 hover:text-white sm:flex">
            <Mail className="size-3.5" /> {SUPPORT_EMAIL}
          </a>
        </div>
      </div>

      {/* Header */}
      <header className="sticky top-0 z-40 border-b bg-background/95 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-7xl items-center gap-6 px-4 sm:px-6">
          <Link href="/" className="flex min-w-0 items-center gap-3">
            <span className="flex size-10 shrink-0 items-center justify-center rounded-md bg-primary text-primary-foreground">
              <LayoutGrid className="size-5" />
            </span>
            <span className="min-w-0 border-l pl-3 leading-tight">
              <span className="block truncate text-sm font-semibold">{t("Government Digital Office Platform")}</span>
              <span className="block truncate text-xs text-muted-foreground">{t("Digital Office Services")}</span>
            </span>
          </Link>
          <nav className="ml-auto hidden h-full items-stretch gap-1 md:flex">
            {nav.map((n) => {
              const current = active === n.href.slice(1);
              return (
                <a key={n.href} href={n.href} aria-current={current ? "location" : undefined}
                  className={cn(
                    "relative -mb-px flex items-center border-b-2 px-3 text-sm font-medium transition-colors",
                    current
                      ? "border-primary text-primary"
                      : "border-transparent text-muted-foreground hover:border-border hover:text-foreground",
                  )}>
                  {t(n.label)}
                </a>
              );
            })}
          </nav>
          <div className="ml-auto flex items-center gap-2 md:ml-4">
            <span className="hidden sm:contents"><LanguageSwitcher /></span>
            <ThemeToggle />
            {user ? (
              <DropdownMenu>
                <DropdownMenuTrigger className="flex items-center gap-2 rounded-md border bg-card py-1 pr-3 pl-1 text-sm hover:bg-muted">
                  <span className="flex size-7 items-center justify-center rounded-sm bg-primary text-xs font-semibold text-primary-foreground">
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
              <Button render={<Link href="/sign-in" />} nativeButton={false} className="h-9 rounded-md px-4">
                <LogIn /> {t("Sign in")}
              </Button>
            )}
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="relative isolate overflow-hidden border-b bg-[#f3f6fa] dark:bg-[#0c1626]">
        <div aria-hidden className="absolute inset-0 -z-10 bg-[linear-gradient(to_right,var(--border)_1px,transparent_1px),linear-gradient(to_bottom,var(--border)_1px,transparent_1px)] [background-size:40px_40px] [mask-image:linear-gradient(to_bottom,black,transparent_85%)] opacity-60" />
        <div className="mx-auto grid max-w-7xl items-center gap-14 px-4 py-16 sm:px-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:py-24">
          <div>
            <Kicker>{t("One connected office for public service")}</Kicker>
            <h1 className="mt-6 text-4xl leading-[1.08] font-semibold tracking-tight text-balance sm:text-5xl xl:text-6xl">
              {t("Government work,")} <span className="text-primary">{t("made simple.")}</span>
            </h1>
            {user && <p className="mt-6 font-medium">{t("Welcome back, {name}", { name: user.name.split(" ")[0] })}</p>}
            <p className={cn(user ? "mt-1" : "mt-6", "max-w-xl text-lg leading-relaxed text-muted-foreground")}>
              {t("Everything your office needs to work faster and serve citizens better — together in one secure place.")}
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button size="lg" render={<Link href={user ? "#services" : "/sign-in"} />} nativeButton={false} className="h-11 rounded-md px-6 text-base">
                {user ? t("Explore services") : t("Sign in")} <ArrowRight />
              </Button>
              <Button size="lg" variant="outline" render={<Link href={user ? "/dashboard" : "#services"} />} nativeButton={false} className="h-11 rounded-md bg-card px-6 text-base">
                {user ? t("Go to dashboard") : t("Explore services")}
              </Button>
            </div>
            <ul className="mt-10 grid max-w-xl gap-x-6 gap-y-3 border-t pt-6 text-sm sm:grid-cols-3">
              {([[KeyRound, "Single sign-on"], [Fingerprint, "2FA enforced"], [UserCog, "Role-based access control"]] as const).map(([Icon, label]) => (
                <li key={label} className="flex items-center gap-2 font-medium text-foreground/80"><Icon className="size-4 shrink-0 text-primary" /> {t(label)}</li>
              ))}
            </ul>
          </div>
          <WorkspaceMock />
        </div>
      </section>

      {/* Institutions */}
      <section id="institutions" aria-label={t("Connected institutions")} className="scroll-mt-[65px] border-b bg-card">
        <div className="[mask-image:linear-gradient(to_right,transparent,black_4%,black_96%,transparent)]">
          <InstitutionRow />
        </div>
      </section>

      <main className="flex-1">
        {/* Services */}
        <section id="services" className="mx-auto max-w-7xl scroll-mt-[65px] px-4 py-20 sm:px-6 lg:py-24">
          <SectionHeading kicker={t("Services")} title={t("Every letter, handled end to end")} text={t("Register, send, route and verify official correspondence in one place.")} />
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            <FeatureCard svc={feature} href={href} />
            {rest.map((svc) => <ServiceCard key={svc.name} svc={svc} href={href} />)}
          </div>
        </section>

        {/* How it works */}
        <section id="how" className="scroll-mt-[65px] border-y bg-muted/30">
          <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:py-24">
            <SectionHeading kicker={t("Designed for momentum")} title={t("From first sign-in to final response, nothing gets lost.")} />
            <ol className="mt-12 grid gap-px overflow-hidden rounded-lg border bg-border md:grid-cols-3">
              {steps.map((s, i) => (
                <li key={s.title} className="bg-card p-7">
                  <div className="flex items-center justify-between">
                    <span className="flex size-11 items-center justify-center rounded-md bg-primary/10 text-primary">
                      <s.icon className="size-5" />
                    </span>
                    <span className="font-mono text-sm font-semibold text-muted-foreground">{String(i + 1).padStart(2, "0")}</span>
                  </div>
                  <p className="mt-6 font-semibold">{t(s.title)}</p>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{t(s.text)}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

      </main>

      {/* Footer */}
      <footer className="border-t border-white/10 bg-[#071c36] text-white">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-[minmax(0,2fr)_repeat(2,minmax(0,1fr))]">
          <div>
            <div className="flex items-center gap-3">
              <span className="flex size-10 items-center justify-center rounded-md bg-white/10"><LayoutGrid className="size-5" /></span>
              <span className="text-sm font-semibold">{t("Government Digital Office Platform")}</span>
            </div>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-white/60">
              {t("A shared digital workspace that helps public institutions work with clarity and accountability.")}
            </p>
            <ul className="mt-5 grid gap-2 text-sm text-white/60">
              <li className="flex items-center gap-2"><MapPin className="size-4" /> {t("Addis Ababa, Ethiopia")}</li>
              <li className="flex items-center gap-2"><Mail className="size-4" /> <a href={`mailto:${SUPPORT_EMAIL}`} className="hover:text-white">{SUPPORT_EMAIL}</a></li>
            </ul>
          </div>
          <div>
            <p className="text-xs font-semibold tracking-[0.14em] text-white/50 uppercase">{t("Platform")}</p>
            <ul className="mt-4 grid gap-2.5 text-sm text-white/75">
              {services.map((svc) => <li key={svc.name}><a href="#services" className="hover:text-white">{t(svc.name)}</a></li>)}
            </ul>
          </div>
          <div>
            <p className="text-xs font-semibold tracking-[0.14em] text-white/50 uppercase">{t("Resources")}</p>
            <ul className="mt-4 grid gap-2.5 text-sm text-white/75">
              <li><a href="#how" className="hover:text-white">{t("User guides")}</a></li>
              <li><a href="#services" className="hover:text-white">{t("System status")}</a></li>
              <li><a href={`mailto:${SUPPORT_EMAIL}`} className="hover:text-white">{t("Request access")}</a></li>
            </ul>
          </div>
        </div>
        <div className="border-t border-white/10">
          <div className="mx-auto flex max-w-7xl flex-col gap-3 px-4 py-5 text-xs text-white/50 sm:px-6 md:flex-row md:items-center md:justify-between">
            <span>{t("© 2026 {org}. All rights reserved.", { org: t("Government Digital Office Platform") })} · {t("Developed by the Ministry of Innovation and Technology")}</span>
            <span className="flex gap-5">
              <a href="#" className="hover:text-white">{t("Privacy policy")}</a>
              <a href="#" className="hover:text-white">{t("Terms of use")}</a>
              <a href="#" className="hover:text-white">{t("Accessibility")}</a>
            </span>
          </div>
        </div>
        <FlagStripe />
      </footer>
    </div>
  );
}
