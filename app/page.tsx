import { DesignCivic } from "@/components/landing/design-civic";
import { DesignSwitcher } from "@/components/landing/design-switcher";

// The civic design (option 1) is the landing page. All candidates stay available at /designs/1–5.
export default function Home() {
  return (
    <>
      <DesignCivic />
      <DesignSwitcher current={1} />
    </>
  );
}
