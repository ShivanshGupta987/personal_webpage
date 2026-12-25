import { FlickeringGrid } from "@/components/magicui/flickering-grid";
import { DATA } from "@/data/resume";
import { ArrowUpRight } from "lucide-react";

export default function ContactSection() {
  return (
    <div className="border rounded-xl p-6 sm:p-10 relative">
      <div className="absolute -top-4 border bg-primary z-10 rounded-xl px-4 py-1 left-1/2 -translate-x-1/2">
        <span className="text-background text-sm font-medium">Profiles</span>
      </div>
      <div className="absolute inset-0 top-0 left-0 right-0 h-1/2 rounded-xl overflow-hidden">
        <FlickeringGrid
          className="h-full w-full"
          squareSize={2}
          gridGap={2}
          style={{
            maskImage: "linear-gradient(to bottom, black, transparent)",
            WebkitMaskImage: "linear-gradient(to bottom, black, transparent)",
          }}
        />
      </div>
      <div className="relative flex flex-col items-center gap-6 text-center">
        <div className="flex flex-col gap-3">
          <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl">
            Find me online
          </h2>
          <p className="mx-auto max-w-lg text-muted-foreground text-balance">
            Competitive programming profiles, or just{" "}
            <a
              href={`mailto:${DATA.contact.email}`}
              className="text-blue-500 hover:underline underline-offset-4"
            >
              drop me an email
            </a>
            .
          </p>
        </div>
        <div className="grid w-full grid-cols-2 sm:grid-cols-3 gap-3">
          {DATA.profiles.map((profile) => {
            const external = profile.url.startsWith("http");
            return (
              <a
                key={profile.name}
                href={profile.url}
                target={external ? "_blank" : undefined}
                rel={external ? "noopener noreferrer" : undefined}
                className="group flex flex-col items-start gap-1 rounded-xl border bg-background/80 backdrop-blur p-4 text-left transition-all hover:ring-2 hover:ring-muted"
              >
                <span className="flex w-full items-center justify-between text-xs text-muted-foreground">
                  {profile.name}
                  <ArrowUpRight
                    className="h-3.5 w-3.5 opacity-0 -translate-x-1 transition-all group-hover:opacity-100 group-hover:translate-x-0"
                    aria-hidden
                  />
                </span>
                <strong className="text-sm font-semibold">
                  {profile.detail}
                </strong>
              </a>
            );
          })}
        </div>
      </div>
    </div>
  );
}
