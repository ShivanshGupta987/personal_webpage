import { cn } from "@/lib/utils";

interface FlowerProps {
  className?: string;
  petals?: number;
  /** Tailwind fill classes for petals and center */
  petalClassName?: string;
  centerClassName?: string;
}

/** Simple decorative SVG flower built from rotated ellipse petals. */
export function Flower({
  className,
  petals = 5,
  petalClassName = "fill-rose-300 dark:fill-rose-400/60",
  centerClassName = "fill-amber-300 dark:fill-amber-400/80",
}: FlowerProps) {
  return (
    <svg
      viewBox="0 0 100 100"
      aria-hidden
      className={cn("pointer-events-none select-none", className)}
    >
      {Array.from({ length: petals }).map((_, i) => (
        <ellipse
          key={i}
          cx="50"
          cy="27"
          rx="14"
          ry="24"
          className={petalClassName}
          transform={`rotate(${(360 / petals) * i} 50 50)`}
        />
      ))}
      <circle cx="50" cy="50" r="11" className={centerClassName} />
    </svg>
  );
}

/** A thin vine divider with small blossoms. */
export function FloralDivider({ className }: { className?: string }) {
  return (
    <div
      aria-hidden
      className={cn("flex items-center gap-3 text-rose-300 dark:text-rose-400/60", className)}
    >
      <div className="h-px flex-1 bg-linear-to-r from-transparent to-rose-300/70 dark:to-rose-400/40" />
      <Flower className="size-4" petals={5} />
      <Flower
        className="size-6"
        petals={6}
        petalClassName="fill-pink-300 dark:fill-pink-400/60"
      />
      <Flower className="size-4" petals={5} />
      <div className="h-px flex-1 bg-linear-to-l from-transparent to-rose-300/70 dark:to-rose-400/40" />
    </div>
  );
}
