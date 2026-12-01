import type { Metadata } from "next";
import { DesignSwitcher } from "@/components/landing/design-switcher";
import { DesignPipeline } from "@/components/landing/design-pipeline";

export const metadata: Metadata = { title: "Landing design 4" };

export default function Page() {
  return (
    <>
      <DesignPipeline />
      <DesignSwitcher current={4} />
    </>
  );
}
