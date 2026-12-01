import type { Metadata } from "next";
import { DesignSwitcher } from "@/components/landing/design-switcher";
import { PortalView } from "@/components/portal-view";

export const metadata: Metadata = { title: "Landing design 1" };

export default function Page() {
  return (
    <>
      <PortalView />
      <DesignSwitcher current={1} />
    </>
  );
}
