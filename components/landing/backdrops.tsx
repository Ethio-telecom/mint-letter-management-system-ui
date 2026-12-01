import { cn } from "@/lib/utils";

/* Simple decorative hero backgrounds for the MInT-token landing designs. Both are aria-hidden and read the `mint` tokens. */

/** Soft wash: a teal glow behind the panel and a faint signal glow at the lower left. No pattern. */
export function GlowField({ className }: { className?: string }) {
  return (
    <div aria-hidden className={cn("absolute inset-0 overflow-hidden", className)}>
      <div className="absolute -top-1/3 right-[-15%] size-[56rem] rounded-full bg-[radial-gradient(circle,color-mix(in_oklab,var(--m-primary-hi)_22%,transparent),transparent_65%)]" />
      <div className="absolute -bottom-1/2 left-[-10%] size-[36rem] rounded-full bg-[radial-gradient(circle,var(--m-signal-soft),transparent_65%)]" />
    </div>
  );
}

/** Faint ruled lines, like letter paper, fading out at the sides. */
export function RuledField({ className }: { className?: string }) {
  return (
    <div aria-hidden
      className={cn("absolute inset-0 bg-[repeating-linear-gradient(to_bottom,transparent_0,transparent_39px,var(--m-line)_39px,var(--m-line)_40px)] [mask-image:linear-gradient(to_right,transparent,#000_25%,#000_75%,transparent)]", className)} />
  );
}
