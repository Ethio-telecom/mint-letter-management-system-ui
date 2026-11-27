"use client";

import { useCallback, useSyncExternalStore } from "react";

// Mock portal-wide SSO session. Replace with the real Keycloak (OIDC) flow:
// signIn → redirect to the Keycloak authorize endpoint; signOut → end-session endpoint.

export type SsoUser = { name: string; username: string };

const KEY = "sso-session";
const EVENT = "sso-change";

function subscribe(cb: () => void) {
  window.addEventListener(EVENT, cb);
  window.addEventListener("storage", cb);
  return () => {
    window.removeEventListener(EVENT, cb);
    window.removeEventListener("storage", cb);
  };
}

function read(): string | null {
  try {
    return window.localStorage.getItem(KEY);
  } catch {
    return null;
  }
}

function write(value: string | null) {
  try {
    if (value === null) window.localStorage.removeItem(KEY);
    else window.localStorage.setItem(KEY, value);
  } catch {
    /* storage unavailable: session lasts for this page only */
  }
  window.dispatchEvent(new Event(EVENT));
}

export function useSso() {
  const raw = useSyncExternalStore(subscribe, read, () => null);
  const user: SsoUser | null = raw ? (JSON.parse(raw) as SsoUser) : null;
  const signIn = useCallback((u: SsoUser) => write(JSON.stringify(u)), []);
  const signOut = useCallback(() => write(null), []);
  return { user, signIn, signOut };
}
