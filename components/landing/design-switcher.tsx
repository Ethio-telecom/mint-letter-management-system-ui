import Link from "next/link";
import { cn } from "@/lib/utils";

/* Floating picker for comparing the landing page candidates at /designs/1–5. Not shown on `/`. */

const designs = [
  { n: 1, name: "Classic" },
  { n: 2, name: "Ledger" },
  { n: 3, name: "Editorial" },
  { n: 4, name: "Pipeline" },
  { n: 5, name: "Civic" },
];

export function DesignSwitcher({ current }: { current: number }) {
  return (
    <nav aria-label="Landing designs"
      className="fixed bottom-5 left-1/2 z-[60] flex -translate-x-1/2 items-center gap-1 rounded-full border border-white/15 bg-[#061a20]/90 p-1.5 text-[13px] text-[#c4dade] shadow-[0_18px_40px_rgba(6,26,32,0.4)] backdrop-blur-md">
      <span className="hidden px-3 font-[family-name:var(--font-jetbrains-mono)] text-[11px] tracking-[0.06em] text-[#5fb4c8] uppercase sm:inline">Design</span>
      {designs.map((d) => (
        <Link key={d.n} href={`/designs/${d.n}`} aria-current={d.n === current ? "page" : undefined}
          className={cn("rounded-full px-3.5 py-1.5 font-medium whitespace-nowrap transition-colors",
            d.n === current ? "bg-[#f7941d] text-[#1a0d00]" : "hover:bg-white/10 hover:text-white")}>
          {d.n}<span className="hidden sm:inline"> · {d.name}</span>
        </Link>
      ))}
    </nav>
  );
}
