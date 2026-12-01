import type { Metadata } from "next";
import { DesignSwitcher } from "@/components/landing/design-switcher";
import { DesignEditorial } from "@/components/landing/design-editorial";

export const metadata: Metadata = { title: "Landing design 3" };

export default function Page() {
  return (
    <>
      <DesignEditorial />
      <DesignSwitcher current={3} />
    </>
  );
}
