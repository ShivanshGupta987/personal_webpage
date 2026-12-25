import BlurFade from "@/components/magicui/blur-fade";
import { FloralDivider, Flower } from "@/components/flower";
import { HindiReader } from "@/components/hindi-reader";
import { HINDI_POSTS } from "@/data/hindi-blog";
import { cn } from "@/lib/utils";
import { ArrowLeft } from "lucide-react";
import type { Metadata } from "next";
import { Noto_Serif_Devanagari } from "next/font/google";
import Link from "next/link";

const devanagari = Noto_Serif_Devanagari({
  subsets: ["devanagari", "latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "हिंदी ब्लॉग",
  description: "शिवांश गुप्ता का हिंदी ब्लॉग — विचार, अनुभव और कहानियाँ।",
};

const BLUR_FADE_DELAY = 0.04;

export default function HindiBlogPage() {
  return (
    <main lang="hi" className={cn("relative flex flex-col gap-10", devanagari.className)}>
      {/* Floating decorative flowers */}
      <Flower className="hidden sm:block absolute top-36 -left-16 size-16 opacity-70 rotate-12" />
      <Flower
        className="hidden sm:block absolute top-24 -right-8 size-14 opacity-60 -rotate-12"
        petals={6}
        petalClassName="fill-pink-300 dark:fill-pink-400/50"
      />
      <Flower
        className="hidden sm:block absolute top-96 -left-10 size-10 opacity-50"
        petals={8}
        petalClassName="fill-fuchsia-200 dark:fill-fuchsia-400/40"
      />

      <BlurFade delay={BLUR_FADE_DELAY}>
        <Link
          href="/"
          lang="en"
          className="inline-flex items-center gap-1.5 text-sm font-sans text-muted-foreground hover:text-foreground transition-colors"
        >
          <ArrowLeft className="size-4" aria-hidden />
          Back to portfolio
        </Link>
      </BlurFade>

      {/* Header */}
      <BlurFade delay={BLUR_FADE_DELAY * 2}>
        <header className="relative overflow-hidden rounded-3xl border border-rose-200/80 dark:border-rose-400/20 bg-linear-to-br from-rose-50 via-pink-50 to-amber-50 dark:from-rose-950/40 dark:via-pink-950/30 dark:to-amber-950/20 px-6 py-12 sm:px-10 text-center">
          <Flower className="absolute -bottom-8 -right-8 size-32 opacity-40" petals={7} />
          <Flower
            className="absolute -top-6 -left-6 size-24 opacity-40"
            petals={6}
            petalClassName="fill-pink-300 dark:fill-pink-400/50"
          />
          <div className="relative flex flex-col items-center gap-4">
            <Flower className="size-12" petals={8} />
            <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-rose-900 dark:text-rose-100">
              हिंदी ब्लॉग
            </h1>
            <p className="max-w-md text-base sm:text-lg leading-relaxed text-rose-800/80 dark:text-rose-200/80 text-balance">
              स्वयं की आवाज़ में उच्चारण का प्रयास, भूल-चूक माफ़।
            </p>
          </div>
        </header>
      </BlurFade>

      <FloralDivider />

      {/* Pick लेखक / कवि and रचना */}
      <BlurFade delay={BLUR_FADE_DELAY * 3}>
        <HindiReader posts={HINDI_POSTS} />
      </BlurFade>

      <FloralDivider className="mt-4" />
    </main>
  );
}
