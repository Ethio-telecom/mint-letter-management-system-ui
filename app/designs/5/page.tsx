import type { Metadata } from "next";
import { DesignSwitcher } from "@/components/landing/design-switcher";
import { DesignPipeline } from "@/components/landing/design-pipeline";

export const metadata: Metadata = { title: "Option 5" };

export default function Page() {
  return (
    <>
      <DesignPipeline />
      <DesignSwitcher current={5} />
    </>
  );
}
