import type { Metadata } from "next";
import { DesignSwitcher } from "@/components/landing/design-switcher";
import { DesignLedger } from "@/components/landing/design-ledger";

export const metadata: Metadata = { title: "Landing design 2" };

export default function Page() {
  return (
    <>
      <DesignLedger />
      <DesignSwitcher current={2} />
    </>
  );
}
