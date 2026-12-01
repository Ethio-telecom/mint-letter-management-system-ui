import { Mail } from "lucide-react";
import { getTenantData, type Letter } from "@/lib/data";
import { cn } from "@/lib/utils";

/* Generic, organization-neutral branding for the landing designs. */

/** Envelope mark in a rounded tile. Colour comes from the caller (e.g. `bg-m-primary text-white`). */
export function BrandMark({ className }: { className?: string }) {
  return (
    <span aria-hidden className={cn("grid size-11 shrink-0 place-items-center rounded-xl", className)}>
      <Mail className="size-[55%]" strokeWidth={1.8} />
    </span>
  );
}

/** Name used wherever the sample data refers to the host organization. */
export const HOST_OFFICE = "Head Office";
/** Reference prefix for sample letters and documents. */
export const REF_PREFIX = "LTR";

const genericName = (name: string) => (name === "Ministry of Innovation and Technology" ? HOST_OFFICE : name);

/** The demo tenant's letters with the host organization's name and reference prefix made generic. */
export const sampleLetters: Letter[] = getTenantData("mint").letters.map((l) => ({
  ...l,
  reference: l.reference.replace(/^MINT/, REF_PREFIX),
  sender: genericName(l.sender),
  recipient: genericName(l.recipient),
}));
