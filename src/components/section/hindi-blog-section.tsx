import { Flower } from "@/components/flower";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";

export default function HindiBlogSection() {
  return (
    <Link
      href="/blog/hindi/"
      className="group relative flex items-center justify-between gap-4 overflow-hidden rounded-xl border border-rose-200/80 dark:border-rose-400/20 bg-linear-to-br from-rose-50 via-pink-50 to-amber-50 dark:from-rose-950/40 dark:via-pink-950/30 dark:to-amber-950/20 p-6 sm:p-8 transition-all hover:ring-2 hover:ring-rose-200 dark:hover:ring-rose-400/30"
    >
      <Flower className="absolute -right-6 -bottom-8 size-28 opacity-40 transition-transform duration-500 group-hover:rotate-45" petals={7} />
      <div className="relative flex items-center gap-4">
        <Flower className="size-10 shrink-0" petals={6} />
        <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-rose-950 dark:text-rose-50">
          Find my Hindi blog
        </h2>
      </div>
      <ArrowUpRight
        className="relative size-5 shrink-0 text-rose-700 dark:text-rose-300 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
        aria-hidden
      />
    </Link>
  );
}
