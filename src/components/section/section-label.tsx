interface Props {
  label: string;
  title?: string;
  subtitle?: string;
}

/** Centered pill label with fading rules on either side (Magic UI style). */
export default function SectionLabel({ label, title, subtitle }: Props) {
  return (
    <div className="flex flex-col gap-y-4 items-center justify-center">
      <div className="flex items-center w-full">
        <div className="flex-1 h-px bg-linear-to-r from-transparent from-5% via-border via-95% to-transparent" />
        <div className="border bg-primary z-10 rounded-xl px-4 py-1">
          <span className="text-background text-sm font-medium">{label}</span>
        </div>
        <div className="flex-1 h-px bg-linear-to-l from-transparent from-5% via-border via-95% to-transparent" />
      </div>
      {(title || subtitle) && (
        <div className="flex flex-col gap-y-3 items-center justify-center">
          {title && (
            <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl text-center text-balance">
              {title}
            </h2>
          )}
          {subtitle && (
            <p className="text-muted-foreground md:text-lg/relaxed lg:text-base/relaxed xl:text-lg/relaxed text-balance text-center">
              {subtitle}
            </p>
          )}
        </div>
      )}
    </div>
  );
}
