import type { Metadata } from "next";
import { DesignSwitcher } from "@/components/landing/design-switcher";
import { DesignCivic } from "@/components/landing/design-civic";

export const metadata: Metadata = { title: "Landing design 5" };

export default function Page() {
  return (
    <>
      <DesignCivic />
      <DesignSwitcher current={5} />
    </>
  );
}
