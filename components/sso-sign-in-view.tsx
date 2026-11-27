"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import {
  ArrowLeft, Building2, Eye, EyeOff, FileStack, LayoutGrid, Loader2, LockKeyhole, Mail, MessagesSquare, ShieldCheck, User,
} from "lucide-react";
import { LanguageSwitcher } from "@/components/language-switcher";
import { ThemeToggle } from "@/components/theme-toggle";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useI18n } from "@/lib/i18n";
import { useSso } from "@/lib/sso";

const moduleIcons = [
  { icon: Mail, color: "#e89e4a" },
  { icon: FileStack, color: "#2fa4b9" },
  { icon: Building2, color: "#8b7cf6" },
  { icon: MessagesSquare, color: "#e0607e" },
];

function nameFrom(username: string) {
  const base = username.split("@")[0].replace(/[._-]+/g, " ").trim() || "User";
  return base.replace(/\b\w/g, (c) => c.toUpperCase());
}

export function SsoSignInView({ next }: { next: string }) {
  const { t } = useI18n();
  const router = useRouter();
  const { signIn } = useSso();
  const [step, setStep] = useState<"credentials" | "otp">("credentials");
  const [username, setUsername] = useState("");
  const [code, setCode] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [busy, setBusy] = useState(false);

  // TODO: replace both steps with the Keycloak OIDC redirect; Keycloak handles password + TOTP.
  function wait(then: () => void) {
    setBusy(true);
    setTimeout(() => {
      setBusy(false);
      then();
    }, 500);
  }

  function finish() {
    signIn({ username, name: nameFrom(username) });
    // The LMS card points at its own /login; with an SSO session go straight in.
    const target = next === "/login" ? "/dashboard" : next;
    if (target.startsWith("http")) window.location.href = target;
    else router.replace(target);
  }

  return (
    <div className="grid min-h-svh flex-1 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] brand-gdop">
      <aside className="relative hidden overflow-hidden bg-[radial-gradient(ellipse_at_top_left,#1a64c0_0%,#0b4185_45%,#072a57_100%)] p-12 text-white lg:flex lg:flex-col lg:justify-between">
        <svg aria-hidden className="absolute inset-0 size-full opacity-[0.07]">
          <defs>
            <pattern id="signin-hex" width="56" height="97" patternUnits="userSpaceOnUse">
              <path d="M28 0 56 16v32L28 64 0 48V16Zm0 97L0 81V64m56 0v17L28 97" fill="none" stroke="white" strokeWidth="1.5" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#signin-hex)" />
        </svg>
        <div aria-hidden className="absolute -right-40 -bottom-40 size-[28rem] rounded-full border-[3rem] border-[#e89e4a]/20" />

        <Link href="/" className="relative flex items-center gap-3">
          <span className="flex size-10 items-center justify-center rounded-xl bg-white/10 ring-1 ring-white/20">
            <LayoutGrid className="size-5" />
          </span>
          <span className="leading-tight">
            <span className="block font-semibold">GDOP</span>
            <span className="block text-xs text-white/60">gdop.gov.et</span>
          </span>
        </Link>

        <div className="relative max-w-md">
          <span className="mb-5 block h-1 w-12 rounded-full bg-[#e89e4a]" />
          <h1 className="text-4xl leading-tight font-semibold tracking-tight text-balance">
            {t("One sign-in for every government office service")}
          </h1>
          <p className="mt-4 text-white/70">{t("Use your GDOP account to access every module.")}</p>
          <div className="mt-10 flex gap-3">
            {moduleIcons.map(({ icon: Icon, color }) => (
              <span key={color} className="flex size-12 items-center justify-center rounded-2xl bg-white/10 ring-1 ring-white/15" style={{ color }}>
                <Icon className="size-5" />
              </span>
            ))}
          </div>
        </div>

        <p className="relative text-xs text-white/50">{t("© 2026 {org}. All rights reserved.", { org: "GDOP" })}</p>
      </aside>

      <main className="relative flex flex-col items-center justify-center bg-card px-6 py-16">
        <div className="absolute top-4 right-4 left-4 flex items-center justify-between gap-2">
          <Link href="/" className="flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground">
            <ArrowLeft className="size-4" /> {t("Back to portal")}
          </Link>
          <div className="flex items-center gap-2">
            <LanguageSwitcher />
            <ThemeToggle />
          </div>
        </div>

        <div className="w-full max-w-sm">
          <div className="mb-8 flex gap-1.5">
            <span className="h-1 flex-1 rounded-full bg-[#e89e4a]" />
            <span className={`h-1 flex-1 rounded-full transition-colors ${step === "otp" ? "bg-[#e89e4a]" : "bg-muted"}`} />
          </div>

          {step === "credentials" ? (
            <>
              <h2 className="text-2xl font-semibold tracking-tight">{t("Sign in to GDOP")}</h2>
              <p className="mt-1.5 mb-8 text-sm text-muted-foreground">{t("One account for every module.")}</p>
              <form className="grid gap-5" onSubmit={(e) => { e.preventDefault(); wait(() => setStep("otp")); }}>
                <div className="grid gap-2">
                  <Label htmlFor="sso-username">{t("Email or username")}</Label>
                  <div className="relative">
                    <User className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
                    <Input id="sso-username" autoComplete="username" autoFocus required value={username}
                      onChange={(e) => setUsername(e.target.value)} placeholder="name@gdop.gov.et" className="h-10 pl-9" />
                  </div>
                </div>
                <div className="grid gap-2">
                  <div className="flex items-center justify-between">
                    <Label htmlFor="sso-password">{t("Password")}</Label>
                    <a href="#" className="text-sm font-medium text-primary underline-offset-4 hover:underline">{t("Forgot password?")}</a>
                  </div>
                  <div className="relative">
                    <LockKeyhole className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
                    <Input id="sso-password" type={showPassword ? "text" : "password"} autoComplete="current-password" required
                      placeholder={t("Enter your password")} className="h-10 px-9" />
                    <button type="button" onClick={() => setShowPassword((v) => !v)}
                      aria-label={showPassword ? t("Hide password") : t("Show password")}
                      className="absolute top-1/2 right-2 flex size-7 -translate-y-1/2 items-center justify-center rounded-md text-muted-foreground hover:text-foreground">
                      {showPassword ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
                    </button>
                  </div>
                </div>
                <Button type="submit" size="lg" className="h-10 w-full" disabled={busy}>
                  {busy && <Loader2 className="animate-spin" />}
                  {t("Sign in")}
                </Button>
              </form>
            </>
          ) : (
            <>
              <h2 className="text-2xl font-semibold tracking-tight">{t("Two-step verification")}</h2>
              <p className="mt-1.5 mb-8 text-sm text-muted-foreground">{t("Enter the 6-digit code from Google Authenticator.")}</p>
              <form className="grid gap-5" onSubmit={(e) => { e.preventDefault(); wait(finish); }}>
                <div className="grid gap-2">
                  <Label htmlFor="sso-code">{t("Authentication code")}</Label>
                  <Input id="sso-code" inputMode="numeric" autoComplete="one-time-code" autoFocus required
                    pattern="\d{6}" maxLength={6} value={code}
                    onChange={(e) => setCode(e.target.value.replace(/\D/g, "").slice(0, 6))}
                    placeholder="000000" className="h-12 text-center font-mono text-2xl tracking-[0.5em]" />
                </div>
                <Button type="submit" size="lg" className="h-10 w-full" disabled={busy || code.length !== 6}>
                  {busy && <Loader2 className="animate-spin" />}
                  {t("Verify and continue")}
                </Button>
                <button type="button" onClick={() => { setStep("credentials"); setCode(""); }}
                  className="flex items-center justify-center gap-1.5 text-sm text-muted-foreground hover:text-foreground">
                  <ArrowLeft className="size-4" /> {t("Use a different account")}
                </button>
              </form>
            </>
          )}

          <p className="mt-10 flex items-center justify-center gap-1.5 text-xs text-muted-foreground">
            <ShieldCheck className="size-3.5" /> {t("Protected by Keycloak")}
          </p>
        </div>
      </main>
    </div>
  );
}
