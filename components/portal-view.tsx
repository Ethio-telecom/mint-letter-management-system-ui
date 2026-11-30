"use client";

import Link from "next/link";
import { useEffect, useState, type ReactNode } from "react";
import {
  ArrowRight, ArrowUpRight, Asterisk, BadgeCheck, Building2, Check, ChevronRight, Cpu, Factory, FileCheck, FilePen, FileText, Fingerprint,
  GraduationCap, Inbox, LayoutGrid, Landmark, Leaf, Lightbulb, Link2, LogIn, LogOut, Mail, MapPin, Network, Route, ScanSearch, Send, Shield,
  StickyNote, type LucideIcon,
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

/* ───────────── Content ───────────── */

/** Steps of a letter's life, shown as chips on the first hero row. */
const lifecycle: TranslationKey[] = ["Create", "Sign", "Approve", "Records"];

const highlights: { icon: LucideIcon; title: TranslationKey; text?: TranslationKey }[] = [
  { icon: FileText, title: "Letter management" },
  { icon: Network, title: "Internal letter flows", text: "Between departments and staff within one institution" },
  { icon: Link2, title: "Letter flows between institutions", text: "Send and receive letters with other institutions" },
];

type Feature = {
  name: TranslationKey;
  text: TranslationKey;
  /** Workflow steps shown as chips on the card. */
  tags: TranslationKey[];
  icon: LucideIcon;
};

const features: Feature[] = [
  { name: "Outgoing letters", text: "Draft, approve, sign and dispatch official letters to other institutions.", tags: ["Draft", "Sign", "Dispatch"], icon: Send },
  { name: "Incoming letters", text: "Register letters received from other institutions and route them to the right office.", tags: ["Register", "Route", "Reply"], icon: Inbox },
  { name: "Internal letters", text: "Exchange letters between departments and offices within your institution.", tags: ["Create", "Route", "Acknowledge"], icon: Building2 },
  { name: "Memos", text: "Share memos across offices and see who has acted on them.", tags: ["Share", "Read", "Act"], icon: StickyNote },
  { name: "Tracking & verification", text: "See who holds every letter and confirm its authenticity by reference number.", tags: ["Track", "Verify"], icon: ScanSearch },
];

const steps: { icon: LucideIcon; title: TranslationKey; text: TranslationKey }[] = [
  { icon: Fingerprint, title: "Sign in once", text: "One account with two-step verification opens your institution's letter workspace." },
  { icon: FilePen, title: "Register or draft", text: "Record incoming letters or draft new ones, each with its own reference number." },
  { icon: Route, title: "Route, sign and dispatch", text: "Letters move through review and approval, with every action on the record." },
];

type Org = { name: TranslationKey; icon: LucideIcon; color: string };

const orgRows: Org[][] = [
  [
    { name: "Addis Ababa Police Commission", icon: Shield, color: "bg-slate-500" },
    { name: "Bio and Emerging Technology Institute", icon: Asterisk, color: "bg-teal-600" },
    { name: "Ministry of Peace", icon: Leaf, color: "bg-green-600" },
    { name: "Civil Service Commission", icon: Landmark, color: "bg-blue-700" },
    { name: "Ministry of Industry", icon: Factory, color: "bg-indigo-900" },
  ],
  [
    { name: "Ministry of Innovation and Technology", icon: Cpu, color: "bg-sky-600" },
    { name: "Ethiopian Intellectual Property Authority", icon: Lightbulb, color: "bg-purple-600" },
    { name: "Ministry of Urban and Infrastructure", icon: Building2, color: "bg-orange-500" },
    { name: "Public Procurement and Property Service", icon: FileCheck, color: "bg-emerald-600" },
    { name: "Ministry of Education", icon: GraduationCap, color: "bg-blue-500" },
  ],
];

const nav: { href: string; label: TranslationKey }[] = [
  { href: "#features", label: "Features" },
  { href: "#how", label: "How it works" },
];

const SUPPORT_EMAIL = "support@gdop.gov.et";

/** External entry point for "Sign in" and "Get started". */
const BDMS_URL = "https://bdms.gdop.gov.et/";

/** The letter system: straight in with a session, via SSO sign-in without one. */
function lettersHref(signedIn: boolean) {
  return signedIn ? "/dashboard" : `/sign-in?next=${encodeURIComponent("/login")}`;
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

function SectionHeading({ kicker, title, text }: { kicker: ReactNode; title: ReactNode; text?: ReactNode }) {
  return (
    <div className="mx-auto max-w-2xl text-center">
      <p className="inline-flex rounded-full bg-primary/10 px-3.5 py-1 text-sm font-semibold text-primary">{kicker}</p>
      <h2 className="mt-4 text-3xl font-bold tracking-tight text-balance sm:text-4xl">{title}</h2>
      {text && <p className="mt-3 text-lg text-muted-foreground">{text}</p>}
    </div>
  );
}

/** A small floating status card laid over the hero illustration. */
function FloatingNote({ icon: Icon, title, text, tone, className }: { icon: LucideIcon; title: string; text: string; tone: string; className?: string }) {
  return (
    <div className={cn("absolute flex items-center gap-3 rounded-2xl border bg-card/95 py-2.5 pr-4 pl-2.5 shadow-[0_16px_40px_-18px_rgb(10_38_71/0.45)] backdrop-blur motion-safe:animate-float", className)}>
      <span className={cn("flex size-9 shrink-0 items-center justify-center rounded-xl", tone)}>
        <Icon className="size-4.5" />
      </span>
      <span className="leading-tight">
        <span className="block text-sm font-semibold whitespace-nowrap">{title}</span>
        <span className="block text-xs whitespace-nowrap text-muted-foreground">{text}</span>
      </span>
    </div>
  );
}

/* ───────────── Hero illustration ───────────── */

/** An officer at a desk holding up an approved letter, beside a filing cabinet. */
function OfficeIllustration({ stamp }: { stamp: string }) {
  const paper = "fill-white stroke-[#dbe4f0] dark:fill-[#16253d] dark:stroke-[#25385a]";
  const bar = "fill-[#e6edf7] dark:fill-[#203350]";
  return (
    <svg viewBox="0 0 620 560" className="h-auto w-full" role="img" aria-hidden>
      <defs>
        <radialGradient id="hero-glow" cx="50%" cy="45%" r="55%">
          <stop offset="0%" stopColor="#cfe0f6" />
          <stop offset="100%" stopColor="#e9f0fa" />
        </radialGradient>
      </defs>
      {/* Backdrop */}
      <circle cx="350" cy="290" r="215" fill="url(#hero-glow)" className="dark:hidden" />
      <circle cx="350" cy="290" r="215" className="hidden fill-[#122340] dark:block" />
      <circle cx="350" cy="290" r="250" fill="none" strokeDasharray="4 10" strokeWidth="2" className="stroke-[#c3d5ee] dark:stroke-[#1f3558]" />

      {/* Envelope */}
      <g transform="rotate(-8 230 80)">
        <rect x="185" y="52" width="88" height="60" rx="6" strokeWidth="3" className="fill-white stroke-[#0b4f9c] dark:fill-[#16253d] dark:stroke-[#5b9cf0]" />
        <path d="M188 56 L229 88 L270 56" fill="none" strokeWidth="3" strokeLinejoin="round" className="stroke-[#0b4f9c] dark:stroke-[#5b9cf0]" />
      </g>

      {/* Shelf with binders */}
      <rect x="430" y="58" width="50" height="58" rx="3" fill="#4a8fe0" />
      <rect x="440" y="76" width="30" height="6" rx="3" fill="#fff" />
      <rect x="484" y="80" width="40" height="36" rx="3" fill="#8bb8ee" />
      <rect x="492" y="94" width="24" height="6" rx="3" fill="#fff" />
      <rect x="528" y="46" width="38" height="70" rx="3" fill="#1e3a8a" />
      <rect x="535" y="60" width="24" height="6" rx="3" fill="#fff" />
      <rect x="418" y="116" width="164" height="9" rx="3" fill="#0b4f9c" />

      {/* Filing cabinet */}
      <rect x="62" y="160" width="160" height="350" rx="10" strokeWidth="2" className={paper} />
      {[0, 1, 2].map((i) => (
        <g key={i}>
          {i > 0 && <line x1="62" x2="222" y1={160 + i * 116} y2={160 + i * 116} strokeWidth="2" className="stroke-[#dbe4f0] dark:stroke-[#25385a]" />}
          <rect x="92" y={178 + i * 116} width="100" height="16" rx="4" className={bar} />
          <rect x="114" y={208 + i * 116} width="56" height="9" rx="4.5" fill="#0b4f9c" />
        </g>
      ))}

      {/* Paper stack on the desk */}
      <rect x="120" y="440" width="104" height="22" rx="2" strokeWidth="1.5" className={paper} />
      <rect x="132" y="420" width="104" height="22" rx="2" strokeWidth="1.5" className={paper} />
      <line x1="146" x2="214" y1="431" y2="431" strokeWidth="2" className="stroke-[#9fbde4]" />
      <line x1="134" x2="202" y1="451" y2="451" strokeWidth="2" className="stroke-[#9fbde4]" />

      {/* Officer */}
      <path d="M296 470 L296 400 Q296 346 350 336 L430 336 Q484 346 484 400 L484 470 Z" fill="#1e3a8a" />
      <path d="M362 336 L390 372 L418 336 Z" fill="#fff" />
      <path d="M385 350 L395 350 L400 400 L390 414 L380 400 Z" fill="#2563eb" />
      <rect x="374" y="296" width="32" height="42" rx="8" fill="#a8693c" />
      <circle cx="334" cy="262" r="12" fill="#b6743f" />
      <circle cx="446" cy="262" r="12" fill="#b6743f" />
      <circle cx="390" cy="258" r="60" fill="#c58048" />
      <path d="M330 252 Q328 192 390 190 Q452 192 450 252 Q446 222 420 216 Q390 230 352 220 Q334 230 330 252 Z" fill="#1c1c22" />
      <circle cx="354" cy="276" r="9" fill="#e58f84" opacity="0.7" />
      <circle cx="426" cy="276" r="9" fill="#e58f84" opacity="0.7" />
      <path d="M356 252 Q366 242 376 252" fill="none" stroke="#1c1c22" strokeWidth="4" strokeLinecap="round" />
      <path d="M404 252 Q414 242 424 252" fill="none" stroke="#1c1c22" strokeWidth="4" strokeLinecap="round" />
      <path d="M362 274 Q390 304 418 274 Z" fill="#fff" stroke="#1c1c22" strokeWidth="4" strokeLinejoin="round" />

      {/* Raised arm and the approved letter */}
      <path d="M470 370 Q510 362 530 330" fill="none" stroke="#1e3a8a" strokeWidth="30" strokeLinecap="round" />
      <g transform="rotate(6 540 220)">
        <rect x="470" y="110" width="150" height="210" rx="6" strokeWidth="2" className={paper} />
        <rect x="490" y="134" width="44" height="9" rx="4.5" fill="#0b4f9c" />
        {[166, 182, 198].map((y, i) => (
          <line key={y} x1="490" x2={i === 2 ? 570 : 598} y1={y} y2={y} strokeWidth="3" strokeLinecap="round" className="stroke-[#c9d8ec] dark:stroke-[#2d4468]" />
        ))}
        <path d="M486 262 q10 -24 20 0 t20 -10 t14 -8" fill="none" strokeWidth="3" strokeLinecap="round" className="stroke-[#0b4f9c] dark:stroke-[#5b9cf0]" />
        <g transform="rotate(8 578 266)">
          <rect x="544" y="250" width="68" height="32" rx="6" fill="none" stroke="#15803d" strokeWidth="2.5" />
          <text x="578" y="271" textAnchor="middle" fontSize="13" fontWeight="700" fill="#15803d">{stamp}</text>
        </g>
      </g>
      <circle cx="600" cy="124" r="22" fill="#15803d" />
      <path d="M589 124 L597 132 L612 116" fill="none" stroke="#fff" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="532" cy="324" r="15" fill="#c58048" />

      {/* Desk */}
      <rect x="252" y="462" width="364" height="22" rx="6" fill="#0b4f9c" />
      <rect x="62" y="462" width="200" height="22" rx="6" fill="#0b4f9c" />
      <rect x="110" y="484" width="470" height="70" rx="4" fill="#1e3a8a" />
      <circle cx="324" cy="470" r="15" fill="#c58048" />
    </svg>
  );
}

/* ───────────── Feature cards ───────────── */

function Tags({ feature, inverted }: { feature: Feature; inverted?: boolean }) {
  const { t } = useI18n();
  return (
    <div className="flex flex-wrap items-center gap-1.5">
      {feature.tags.map((tag, i) => (
        <span key={tag} className="flex items-center gap-1.5">
          {i > 0 && <ChevronRight className={cn("size-3", inverted ? "text-white/40" : "text-muted-foreground/60")} />}
          <span className={cn("rounded-full px-2.5 py-0.5 text-xs font-medium", inverted ? "bg-white/10 text-white/90" : "bg-primary/10 text-primary")}>{t(tag)}</span>
        </span>
      ))}
    </div>
  );
}

const trail: TranslationKey[] = ["Draft", "Approved", "Signed", "Dispatched"];

/** The lead feature: a solid navy card with the letter's route. */
function LeadFeatureCard({ feature, href }: { feature: Feature; href: string }) {
  const { t } = useI18n();
  return (
    <Link href={href}
      className="group relative flex flex-col overflow-hidden rounded-3xl bg-[#0b2a55] p-8 text-white transition hover:bg-[#0d3163] focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:outline-none lg:row-span-2 dark:bg-[#0f2a52] dark:hover:bg-[#12325f]">
      <div aria-hidden className="absolute -top-24 -right-24 size-72 rounded-full bg-[#2f7be0]/25 blur-2xl" />
      <div aria-hidden className="absolute inset-0 bg-[radial-gradient(rgb(255_255_255/0.08)_1px,transparent_1px)] [background-size:22px_22px]" />
      <div className="relative flex items-start justify-between">
        <span className="flex size-12 items-center justify-center rounded-2xl bg-white/10 text-white">
          <feature.icon className="size-5" />
        </span>
        <span className="flex size-9 items-center justify-center rounded-full border border-white/15 text-white/70 transition group-hover:border-white/40 group-hover:text-white">
          <ArrowUpRight className="size-4" />
        </span>
      </div>
      <h3 className="relative mt-8 text-2xl font-bold tracking-tight">{t(feature.name)}</h3>
      <p className="relative mt-2 text-white/70">{t(feature.text)}</p>

      <ol className="relative my-8 grid gap-2.5">
        {trail.map((step, i) => (
          <li key={step} className="flex items-center gap-3 rounded-xl bg-white/[0.07] px-3 py-2.5 text-sm">
            <span className={cn("flex size-6 items-center justify-center rounded-full", i < 3 ? "bg-emerald-400 text-[#0b2a55]" : "border border-dashed border-white/40")}>
              {i < 3 && <Check className="size-3.5" />}
            </span>
            <span className={cn("font-medium", i < 3 ? "text-white" : "text-white/60")}>{t(step)}</span>
          </li>
        ))}
      </ol>

      <div className="relative mt-auto">
        <Tags feature={feature} inverted />
      </div>
    </Link>
  );
}

function FeatureCard({ feature, href }: { feature: Feature; href: string }) {
  const { t } = useI18n();
  return (
    <Link href={href}
      className="group flex flex-col rounded-3xl border bg-card p-7 transition hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-[0_18px_40px_-20px_rgb(10_38_71/0.3)] focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none">
      <div className="flex items-start justify-between">
        <span className="flex size-12 items-center justify-center rounded-2xl bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
          <feature.icon className="size-5" />
        </span>
        <ArrowUpRight className="size-4 text-muted-foreground transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary" />
      </div>
      <h3 className="mt-6 text-lg leading-snug font-semibold tracking-tight">{t(feature.name)}</h3>
      <p className="mt-1.5 flex-1 text-sm leading-relaxed text-muted-foreground">{t(feature.text)}</p>
      <div className="mt-6 border-t pt-4">
        <Tags feature={feature} />
      </div>
    </Link>
  );
}

/* ───────────── Organizations strip ───────────── */

/** One endless row of organization chips. The list is doubled so the loop is seamless. */
function OrgRow({ orgs, reverse }: { orgs: Org[]; reverse?: boolean }) {
  const { t } = useI18n();
  return (
    <div className="group/row flex overflow-hidden py-1">
      {[0, 1].map((copy) => (
        <ul key={copy} aria-hidden={copy === 1 || undefined}
          className={cn("flex shrink-0 animate-marquee gap-2.5 pr-2.5 motion-reduce:animate-none group-hover/row:[animation-play-state:paused]", reverse && "[animation-direction:reverse]")}>
          {[...orgs, ...orgs].map((org, i) => (
            <li key={`${org.name}-${i}`}
              className="flex shrink-0 items-center gap-2 rounded-full border bg-card/90 py-1 pr-3.5 pl-1 shadow-[0_2px_8px_-4px_rgb(10_38_71/0.18)] backdrop-blur transition-colors hover:border-primary/30 hover:bg-card">
              <span className={cn("flex size-7 shrink-0 items-center justify-center rounded-full text-white ring-2 ring-background", org.color)}>
                <org.icon className="size-3.5" />
              </span>
              <span className="text-[13px] font-medium whitespace-nowrap text-foreground/85">{t(org.name)}</span>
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
  const startHref = user ? href : BDMS_URL;
  const [lead, ...rest] = features;
  const active = useActiveSection(nav.map((n) => n.href.slice(1)));
  const [before, after = ""] = t("Move government work {highlight}").split("{highlight}");

  return (
    <div className="brand-gdop flex min-h-svh flex-1 flex-col bg-background">
      {/* Header */}
      <header className="sticky top-0 z-40 border-b bg-background/90 backdrop-blur-md">
        <div className="mx-auto flex h-18 max-w-7xl items-center gap-6 px-4 sm:px-6">
          <Link href="/" aria-label={t("Digital Office")} className="flex min-w-0 items-center gap-3">
            <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-[0_6px_16px_-6px_var(--primary)]">
              <LayoutGrid className="size-5" />
            </span>
          </Link>
          <nav className="ml-auto hidden items-center gap-1 rounded-full border bg-card/70 p-1 md:flex">
            {nav.map((n) => {
              const current = active === n.href.slice(1);
              return (
                <a key={n.href} href={n.href} aria-current={current ? "location" : undefined}
                  className={cn(
                    "rounded-full px-4 py-1.5 text-sm font-medium transition-colors",
                    current ? "bg-primary/10 text-primary" : "text-muted-foreground hover:text-foreground",
                  )}>
                  {t(n.label)}
                </a>
              );
            })}
          </nav>
          <div className="ml-auto flex items-center gap-2 md:ml-0">
            <span className="hidden sm:contents"><LanguageSwitcher /></span>
            <ThemeToggle />
            {user ? (
              <DropdownMenu>
                <DropdownMenuTrigger className="flex items-center gap-2 rounded-full border bg-card py-1 pr-3 pl-1 text-sm hover:bg-muted">
                  <span className="flex size-8 items-center justify-center rounded-full bg-primary text-xs font-semibold text-primary-foreground">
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
              <Button render={<a href={BDMS_URL} />} nativeButton={false} className="h-10 rounded-full px-5">
                <LogIn /> {t("Sign in")}
              </Button>
            )}
          </div>
        </div>
      </header>

      <main className="flex-1">
        {/* Hero + organizations share the dotted backdrop */}
        <div className="relative isolate overflow-hidden border-b bg-[#f5f8fc] dark:bg-[#0b1524]">
          <div aria-hidden className="absolute inset-0 -z-10 bg-[radial-gradient(var(--border)_1.2px,transparent_1.2px)] [background-size:28px_28px] [mask-image:radial-gradient(ellipse_at_top,black_40%,transparent_80%)]" />
          <div aria-hidden className="absolute -top-40 right-0 -z-10 size-[40rem] rounded-full bg-primary/10 blur-3xl" />
          <div aria-hidden className="absolute bottom-0 -left-40 -z-10 size-[30rem] rounded-full bg-sky-400/10 blur-3xl" />

          <section className="mx-auto grid max-w-7xl items-center gap-12 px-4 pt-14 pb-16 sm:px-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.95fr)] lg:pt-20">
            <div>
              <p className="inline-flex items-center gap-2 rounded-full border bg-card/80 py-1 pr-3.5 pl-1 text-sm font-medium shadow-sm">
                <span className="rounded-full bg-primary px-2 py-0.5 text-xs font-semibold text-primary-foreground">{t("New")}</span>
                {t("Digital signatures and live tracking")}
              </p>
              <h1 className="mt-6 text-4xl leading-[1.12] font-bold tracking-tight text-balance sm:text-5xl xl:text-6xl">
                {before}
                <span className="relative whitespace-nowrap text-primary">
                  {t("forward")}
                  <svg aria-hidden viewBox="0 0 200 12" preserveAspectRatio="none" className="absolute -bottom-2 left-0 h-3 w-full text-primary/30">
                    <path d="M2 9 Q100 -1 198 7" fill="none" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
                  </svg>
                </span>
                {after}
              </h1>
              {user && <p className="mt-6 font-medium">{t("Welcome back, {name}", { name: user.name.split(" ")[0] })}</p>}
              <p className={cn(user ? "mt-1" : "mt-6", "max-w-2xl text-lg leading-relaxed text-muted-foreground")}>
                {t("Manage letters and documents easily with our secure and efficient system.")}
              </p>

              <ul className="mt-9 max-w-xl divide-y overflow-hidden rounded-3xl border bg-card shadow-[0_20px_50px_-28px_rgb(10_38_71/0.35)]">
                {highlights.map((h, i) => (
                  <li key={h.title} className="flex gap-4 p-5 transition-colors hover:bg-primary/[0.03]">
                    <span className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                      <h.icon className="size-5" />
                    </span>
                    <div className="min-w-0">
                      <p className="font-semibold">{t(h.title)}</p>
                      {i === 0 ? (
                        <ol className="mt-2.5 flex flex-wrap items-center gap-2">
                          {lifecycle.map((step, s) => (
                            <li key={step} className="flex items-center gap-2">
                              {s > 0 && <span aria-hidden className="h-0.5 w-3 rounded bg-primary/25" />}
                              <span className="rounded-full bg-primary/10 px-3.5 py-1 text-sm font-medium text-primary">{t(step)}</span>
                            </li>
                          ))}
                        </ol>
                      ) : (
                        h.text && <p className="mt-1 text-sm text-muted-foreground">{t(h.text)}</p>
                      )}
                    </div>
                  </li>
                ))}
              </ul>

              <div className="mt-9 flex flex-wrap gap-3">
                <Button size="lg" render={<a href={startHref} />} nativeButton={false} className="h-13 rounded-full px-8 text-base shadow-[0_12px_28px_-12px_var(--primary)]">
                  {user ? t("Go to dashboard") : t("Get started")} <ArrowRight />
                </Button>
                <Button size="lg" variant="outline" render={<a href="#features" />} nativeButton={false} className="h-13 rounded-full bg-card px-8 text-base">
                  {t("Explore features")}
                </Button>
              </div>
            </div>

            <div className="relative mx-auto w-full max-w-xl lg:max-w-none">
              <OfficeIllustration stamp={t("Approved")} />
              <FloatingNote icon={Send} title={t("Letter dispatched")} text={t("Ministry of Peace")}
                tone="bg-primary/10 text-primary" className="top-[38%] -left-2 hidden sm:flex lg:-left-6" />
              <FloatingNote icon={BadgeCheck} title={t("Reference verified")} text="MInT/2026/0142"
                tone="bg-emerald-500/12 text-emerald-700 dark:text-emerald-400" className="right-0 bottom-[10%] hidden [animation-delay:1.5s] sm:flex" />
            </div>
          </section>

          {/* Organizations */}
          <section aria-labelledby="orgs-heading" className="pb-14">
            <div className="mx-auto flex max-w-2xl items-center gap-4 px-4">
              <span aria-hidden className="h-px flex-1 bg-gradient-to-r from-transparent to-border" />
              <h2 id="orgs-heading" className="text-center text-xs font-semibold tracking-[0.14em] text-muted-foreground uppercase">
                {t("Organizations using the system")}
              </h2>
              <span aria-hidden className="h-px flex-1 bg-gradient-to-l from-transparent to-border" />
            </div>
            <div className="mx-auto mt-5 grid max-w-[90rem] gap-1.5 [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
              {orgRows.map((orgs, i) => <OrgRow key={i} orgs={orgs} reverse={i === 1} />)}
            </div>
          </section>
        </div>

        {/* Features */}
        <section id="features" className="mx-auto max-w-7xl scroll-mt-[73px] px-4 py-20 sm:px-6 lg:py-28">
          <SectionHeading kicker={t("Features")} title={t("Every letter, handled end to end")} text={t("Register, send, route and verify official correspondence in one place.")} />
          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            <LeadFeatureCard feature={lead} href={href} />
            {rest.map((f) => <FeatureCard key={f.name} feature={f} href={href} />)}
          </div>
        </section>

        {/* How it works */}
        <section id="how" className="scroll-mt-[73px] border-y bg-[#f5f8fc] dark:bg-[#0b1524]">
          <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:py-28">
            <SectionHeading kicker={t("How it works")} title={t("From first sign-in to final response, nothing gets lost.")} />
            <ol className="relative mt-14 grid gap-5 md:grid-cols-3">
              <span aria-hidden className="absolute top-12 right-[16%] left-[16%] hidden border-t-2 border-dashed border-primary/25 md:block" />
              {steps.map((s, i) => (
                <li key={s.title} className="relative rounded-3xl border bg-card p-7 text-center">
                  <span className="relative mx-auto flex size-12 items-center justify-center rounded-2xl bg-primary text-primary-foreground shadow-[0_10px_24px_-10px_var(--primary)]">
                    <s.icon className="size-5" />
                    <span className="absolute -top-2 -right-2 flex size-6 items-center justify-center rounded-full border-2 border-card bg-background text-[11px] font-bold text-primary">{i + 1}</span>
                  </span>
                  <p className="mt-6 text-lg font-semibold">{t(s.title)}</p>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{t(s.text)}</p>
                </li>
              ))}
            </ol>
            <div className="mt-12 text-center">
              <Button size="lg" render={<a href={startHref} />} nativeButton={false} className="h-12 rounded-full px-7 text-base">
                {user ? t("Go to dashboard") : t("Get started")} <ArrowRight />
              </Button>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-[#071c36] text-white">
        <div className="mx-auto flex max-w-7xl flex-col gap-8 px-4 py-12 sm:px-6 md:flex-row md:items-start md:justify-between">
          <div className="max-w-md">
            <div className="flex items-center gap-3">
              <span className="flex size-10 items-center justify-center rounded-xl bg-white/10"><LayoutGrid className="size-5" /></span>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-white/60">
              {t("Send, receive and track official correspondence across government organizations.")}
            </p>
          </div>
          <ul className="grid gap-2.5 text-sm text-white/70">
            <li className="flex items-center gap-2"><MapPin className="size-4 text-white/50" /> {t("Addis Ababa, Ethiopia")}</li>
            <li className="flex items-center gap-2"><Mail className="size-4 text-white/50" /> <a href={`mailto:${SUPPORT_EMAIL}`} className="hover:text-white">{SUPPORT_EMAIL}</a></li>
          </ul>
        </div>
        <div className="border-t border-white/10">
          <div className="mx-auto flex max-w-7xl flex-col gap-3 px-4 py-5 text-xs text-white/50 sm:px-6 md:flex-row md:items-center md:justify-between">
            <span>{t("© 2026 {org}. All rights reserved.", { org: t("Digital Office") })} · {t("Developed by the Ministry of Innovation and Technology")}</span>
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
