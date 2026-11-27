import type { Metadata } from "next";
import { PortalView } from "@/components/portal-view";

export const metadata: Metadata = { title: "Portal" };

export default function Home() {
  return <PortalView />;
}
