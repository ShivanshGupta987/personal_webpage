"use client";

import { Flower } from "@/components/flower";
import { Icons } from "@/components/icons";
import type { HindiPost } from "@/data/hindi-blog";
import { ChevronDown } from "lucide-react";
import { useMemo, useState, useSyncExternalStore } from "react";

const ALL = "";

function subscribeToHash(callback: () => void) {
  window.addEventListener("hashchange", callback);
  return () => window.removeEventListener("hashchange", callback);
}

function readHash() {
  return decodeURIComponent(window.location.hash.slice(1));
}

function setSlug(slug: string) {
  if (slug) {
    window.location.hash = encodeURIComponent(slug);
  } else {
    window.history.pushState(null, "", window.location.pathname);
    window.dispatchEvent(new HashChangeEvent("hashchange"));
  }
}

function formatDate(iso: string) {
  // Dates are plain calendar days ("2026-12-24"); format in UTC so every
  // visitor sees the same day regardless of their timezone.
  return new Date(iso).toLocaleDateString("hi-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
}

function Select({
  id,
  label,
  value,
  onChange,
  disabled,
  children,
}: {
  id: string;
  label: string;
  value: string;
  onChange: (v: string) => void;
  disabled?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-1 min-w-0 flex-col gap-1.5">
      <label
        htmlFor={id}
        className="text-sm font-semibold text-rose-900 dark:text-rose-100"
      >
        {label}
      </label>
      <div className="relative">
        <select
          id={id}
          value={value}
          disabled={disabled}
          onChange={(e) => onChange(e.target.value)}
          className="w-full appearance-none rounded-xl border border-rose-200 dark:border-rose-400/30 bg-white/80 dark:bg-rose-950/30 py-2.5 pl-4 pr-10 text-base text-foreground shadow-sm transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-rose-300 dark:focus-visible:ring-rose-400/50 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {children}
        </select>
        <ChevronDown
          className="pointer-events-none absolute right-3 top-1/2 size-4 -translate-y-1/2 text-rose-500 dark:text-rose-300"
          aria-hidden
        />
      </div>
    </div>
  );
}

export function HindiReader({ posts }: { posts: HindiPost[] }) {
  const sorted = useMemo(
    () => [...posts].sort((a, b) => b.date.localeCompare(a.date)),
    [posts]
  );
  const authors = useMemo(
    () =>
      Array.from(new Set(sorted.map((p) => p.author))).sort((a, b) =>
        a.localeCompare(b, "hi")
      ),
    [sorted]
  );

  // The selected rachna lives in the URL hash (/blog/hindi/#slug), so it can be
  // shared as a link and the browser's back button works.
  const slug = useSyncExternalStore(subscribeToHash, readHash, () => ALL);
  const selected = sorted.find((p) => p.slug === slug);

  const [pickedAuthor, setAuthor] = useState<string>(ALL);
  const author = selected ? selected.author : pickedAuthor;

  const rachnas = author ? sorted.filter((p) => p.author === author) : sorted;
  const empty = sorted.length === 0;

  return (
    <div className="flex flex-col gap-8">
      {/* Pickers */}
      <div className="flex flex-col sm:flex-row gap-4 rounded-2xl border border-rose-200/80 dark:border-rose-400/20 bg-rose-50/50 dark:bg-rose-950/15 p-5">
        <Select
          id="lekhak"
          label="लेखक / कवि"
          value={author}
          disabled={empty}
          onChange={(v) => {
            setAuthor(v);
            setSlug(ALL);
          }}
        >
          <option value={ALL}>सभी लेखक / कवि</option>
          {authors.map((a) => (
            <option key={a} value={a}>
              {a}
            </option>
          ))}
        </Select>
        <Select
          id="rachna"
          label="रचना"
          value={slug}
          disabled={empty}
          onChange={(v) => {
            setSlug(v);
            const post = sorted.find((p) => p.slug === v);
            if (post) setAuthor(post.author);
          }}
        >
          <option value={ALL}>
            {author ? "कोई रचना चुनें" : "सभी रचनाएँ"}
          </option>
          {rachnas.map((p) => (
            <option key={p.slug} value={p.slug}>
              {author ? p.title : `${p.title} — ${p.author}`}
            </option>
          ))}
        </Select>
      </div>

      {/* Content */}
      {empty ? null : selected ? (
        <article className="relative rounded-2xl border border-rose-200/80 dark:border-rose-400/20 bg-card p-6 sm:p-8 shadow-sm">
          <Flower className="absolute top-4 right-4 size-6 opacity-60" />
          <p className="text-sm text-rose-700/80 dark:text-rose-300/80">
            {selected.author} · दिनांक:{" "}
            <time dateTime={selected.date}>{formatDate(selected.date)}</time>
          </p>
          <h2 className="mt-2 text-2xl sm:text-3xl font-semibold leading-snug text-rose-950 dark:text-rose-50">
            {selected.title}
          </h2>
          {selected.summary && (
            <p className="mt-2 text-muted-foreground italic">
              {selected.summary}
            </p>
          )}
          {selected.audio && (
            <div className="mt-5 flex flex-col gap-2 rounded-xl border border-rose-200/80 dark:border-rose-400/20 bg-rose-50/60 dark:bg-rose-950/20 p-3">
              <audio
                aria-label="कविता पाठ"
                key={selected.slug}
                controls
                preload="metadata"
                src={selected.audio}
                className="w-full"
              />
            </div>
          )}
          {selected.youtube && (
            <a
              href={selected.youtube.url}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-flex items-center gap-2 text-sm text-rose-700 dark:text-rose-300 hover:underline underline-offset-4"
            >
              <Icons.youtube className="size-4 shrink-0" aria-hidden />
              {selected.youtube.label}
            </a>
          )}
          <div className="mt-6 flex flex-col gap-5 text-[1.05rem] leading-[1.9] text-foreground/90 whitespace-pre-line">
            {selected.body.map((para, j) => (
              <p key={j}>{para}</p>
            ))}
          </div>
          <button
            type="button"
            onClick={() => {
              setAuthor(selected.author);
              setSlug(ALL);
            }}
            className="mt-8 text-sm text-rose-700 dark:text-rose-300 hover:underline underline-offset-4"
          >
            ← {author ? `${author} की सभी रचनाएँ` : "सभी रचनाएँ"}
          </button>
        </article>
      ) : (
        <ul className="grid gap-3 sm:grid-cols-2">
          {rachnas.map((p) => (
            <li key={p.slug}>
              <button
                type="button"
                onClick={() => {
                  setAuthor(p.author);
                  setSlug(p.slug);
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }}
                className="group relative flex h-full w-full flex-col gap-1.5 rounded-2xl border border-rose-200/80 dark:border-rose-400/20 bg-card p-5 text-left shadow-sm transition-all hover:ring-2 hover:ring-rose-200 dark:hover:ring-rose-400/30"
              >
                <Flower className="absolute top-3 right-3 size-5 opacity-50 transition-transform duration-500 group-hover:rotate-45" />
                <span className="text-xs text-rose-700/80 dark:text-rose-300/80">
                  {p.author}
                </span>
                <span className="text-lg font-semibold leading-snug text-rose-950 dark:text-rose-50">
                  {p.title}
                </span>
                <time
                  dateTime={p.date}
                  className="text-xs text-muted-foreground"
                >
                  दिनांक: {formatDate(p.date)}
                </time>
                {p.summary && (
                  <span className="text-sm text-muted-foreground line-clamp-2">
                    {p.summary}
                  </span>
                )}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
