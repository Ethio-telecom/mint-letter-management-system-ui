import type { Metadata } from "next";
import { Suspense } from "react";
import { SsoSignInView } from "@/components/sso-sign-in-view";

export const metadata: Metadata = { title: "Sign in" };

/** Only allow returning to this app or a gdop.gov.et module, never an arbitrary site. */
function safeNext(value: string | string[] | undefined) {
  const next = Array.isArray(value) ? value[0] : value;
  if (!next) return "/";
  if (next.startsWith("/") && !next.startsWith("//")) return next;
  try {
    const url = new URL(next);
    if (url.protocol === "https:" && (url.hostname === "gdop.gov.et" || url.hostname.endsWith(".gdop.gov.et"))) return url.toString();
  } catch {
    /* not a URL */
  }
  return "/";
}

async function SignIn({ searchParams }: { searchParams: PageProps<"/sign-in">["searchParams"] }) {
  const { next } = await searchParams;
  return <SsoSignInView next={safeNext(next)} />;
}

export default function SignInPage({ searchParams }: PageProps<"/sign-in">) {
  return (
    <Suspense>
      <SignIn searchParams={searchParams} />
    </Suspense>
  );
}
