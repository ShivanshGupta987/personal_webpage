import BlurFade from "@/components/magicui/blur-fade";
import BlurFadeText from "@/components/magicui/blur-fade-text";
import ContactSection from "@/components/section/contact-section";
import ExperienceSection from "@/components/section/experience-section";
import HindiBlogSection from "@/components/section/hindi-blog-section";
import ProjectsSection from "@/components/section/projects-section";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Icons } from "@/components/icons";
import { DATA } from "@/data/resume";
import { cn } from "@/lib/utils";
import { ArrowUpRight, MapPinIcon } from "lucide-react";

const BLUR_FADE_DELAY = 0.04;

const ctaBase =
  "inline-flex items-center gap-2 h-9 px-4 rounded-xl text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";
const ctaPrimary = cn(ctaBase, "bg-primary text-primary-foreground hover:bg-primary/90");
const ctaSecondary = cn(ctaBase, "border bg-background hover:bg-muted");

export default function Page() {
  return (
    <main className="min-h-dvh flex flex-col gap-14 relative">
      {/* Hero */}
      <section id="hero" className="scroll-mt-12">
        <div className="mx-auto w-full max-w-2xl space-y-8">
          <div className="gap-2 gap-y-6 flex flex-col md:flex-row justify-between">
            <div className="gap-3 flex flex-col order-2 md:order-1">
              <BlurFadeText
                delay={BLUR_FADE_DELAY}
                className="text-3xl font-semibold tracking-tighter sm:text-4xl lg:text-5xl"
                yOffset={8}
                text={DATA.name}
              />
              <BlurFade delay={BLUR_FADE_DELAY * 2}>
                <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-muted-foreground">
                  {DATA.roles.map((role, i) => (
                    <span key={role} className="flex items-center gap-2">
                      {i > 0 && <span aria-hidden>·</span>}
                      {role}
                    </span>
                  ))}
                  <span className="flex items-center gap-1">
                    <span aria-hidden>·</span>
                    <MapPinIcon className="size-3.5" aria-hidden />
                    {DATA.location}
                  </span>
                </div>
              </BlurFade>
            </div>
            <BlurFade delay={BLUR_FADE_DELAY} className="order-1 md:order-2">
              <Avatar className="size-24 md:size-32 border rounded-full shadow-lg ring-4 ring-muted">
                {DATA.avatarUrl && (
                  <AvatarImage alt={DATA.name} src={DATA.avatarUrl} />
                )}
                <AvatarFallback className="text-2xl md:text-3xl font-semibold tracking-tight">
                  {DATA.initials}
                </AvatarFallback>
              </Avatar>
            </BlurFade>
          </div>

          <BlurFade delay={BLUR_FADE_DELAY * 3}>
            <div className="flex flex-wrap gap-2">
              <a className={ctaPrimary} href={`mailto:${DATA.contact.email}`}>
                <Icons.email className="size-4" aria-hidden />
                Email Me
              </a>
              <a
                className={ctaSecondary}
                href={DATA.contact.social.LinkedIn.url}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Icons.linkedin className="size-4" aria-hidden />
                LinkedIn
              </a>
              <a
                className={ctaSecondary}
                href={DATA.contact.social.GitHub.url}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Icons.github className="size-4" aria-hidden />
                GitHub
              </a>
            </div>
          </BlurFade>

          <BlurFade delay={BLUR_FADE_DELAY * 4}>
            <div className="grid grid-cols-3 gap-3">
              {DATA.stats.map((stat) => (
                <div
                  key={stat.label}
                  className="flex flex-col gap-1 rounded-xl border bg-card p-3 sm:p-4"
                >
                  <strong className="text-xl sm:text-2xl font-semibold tracking-tight tabular-nums">
                    {stat.value}
                  </strong>
                  <span className="text-xs text-muted-foreground">
                    {stat.label}
                  </span>
                </div>
              ))}
            </div>
          </BlurFade>
        </div>
      </section>

      {/* About */}
      <section id="about" className="scroll-mt-12">
        <div className="flex min-h-0 flex-col gap-y-4">
          <BlurFade delay={BLUR_FADE_DELAY * 5}>
            <h2 className="text-xl font-bold">About</h2>
            <p className="text-muted-foreground text-sm mt-1 whitespace-pre-line">
              {DATA.aboutHeading}
            </p>
          </BlurFade>
          <BlurFade delay={BLUR_FADE_DELAY * 6}>
            <p className="text-pretty font-sans leading-relaxed text-muted-foreground">
              {DATA.summary}
            </p>
          </BlurFade>
        </div>
      </section>

      {/* Education */}
      <section id="education" className="scroll-mt-12">
        <div className="flex min-h-0 flex-col gap-y-6">
          <BlurFade delay={BLUR_FADE_DELAY * 7}>
            <h2 className="text-xl font-bold">Education</h2>
            <p className="text-muted-foreground text-sm mt-1">
              Academic foundation
            </p>
          </BlurFade>
          <div className="flex flex-col gap-8">
            {DATA.education.map((education, index) => {
              const inner = (
                <>
                  <div className="flex items-center gap-x-3 flex-1 min-w-0">
                    <div className="size-8 md:size-10 border rounded-full shadow ring-2 ring-border bg-muted flex-none flex items-center justify-center text-[10px] md:text-xs font-semibold text-muted-foreground">
                      {education.school
                        .split(" ")
                        .filter((w) => /^[A-Z]/.test(w))
                        .map((w) => w[0])
                        .join("")
                        .slice(0, 3)}
                    </div>
                    <div className="flex-1 min-w-0 flex flex-col gap-0.5">
                      <div className="font-semibold leading-none flex items-center gap-2">
                        {education.school}
                        {education.href && (
                          <ArrowUpRight
                            className="h-3.5 w-3.5 text-muted-foreground opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200"
                            aria-hidden
                          />
                        )}
                      </div>
                      <div className="font-sans text-sm text-muted-foreground">
                        {education.degree}
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-1 text-xs tabular-nums text-muted-foreground text-right flex-none">
                    <span>
                      {education.start} - {education.end}
                    </span>
                  </div>
                </>
              );
              const cls = "flex items-center gap-x-3 justify-between group";
              return (
                <BlurFade
                  key={education.degree}
                  delay={BLUR_FADE_DELAY * 8 + index * 0.05}
                >
                  {education.href ? (
                    <a
                      href={education.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={cls}
                    >
                      {inner}
                    </a>
                  ) : (
                    <div className={cls}>{inner}</div>
                  )}
                </BlurFade>
              );
            })}
          </div>
        </div>
      </section>

      {/* Skills */}
      <section id="skills" className="scroll-mt-12">
        <div className="flex min-h-0 flex-col gap-y-4">
          <BlurFade delay={BLUR_FADE_DELAY * 9}>
            <h2 className="text-xl font-bold">Skills</h2>
            <p className="text-muted-foreground text-sm mt-1">Core strengths</p>
          </BlurFade>
          <div className="flex flex-wrap gap-2">
            {DATA.skills.map((skill, id) => (
              <BlurFade key={skill} delay={BLUR_FADE_DELAY * 10 + id * 0.03}>
                <div className="border bg-background border-border ring-2 ring-border/20 rounded-xl h-8 w-fit px-4 flex items-center">
                  <span className="text-foreground text-sm font-medium">
                    {skill}
                  </span>
                </div>
              </BlurFade>
            ))}
          </div>
          <BlurFade delay={BLUR_FADE_DELAY * 11}>
            <div className="text-sm">
              <h3 className="font-semibold">Key coursework</h3>
              <p className="text-muted-foreground mt-1">{DATA.coursework}</p>
            </div>
          </BlurFade>
        </div>
      </section>

      {/* Projects */}
      <section id="projects" className="scroll-mt-12">
        <BlurFade delay={BLUR_FADE_DELAY * 11}>
          <ProjectsSection />
        </BlurFade>
      </section>

      {/* Experience: responsibilities + achievements */}
      <section id="experience" className="scroll-mt-12">
        <ExperienceSection />
      </section>

      {/* Contact / profiles */}
      <section id="contact" className="scroll-mt-12 pt-4">
        <BlurFade delay={BLUR_FADE_DELAY * 18}>
          <ContactSection />
        </BlurFade>
      </section>

      {/* Hindi blog */}
      <section id="hindi-blog" className="scroll-mt-12">
        <BlurFade delay={BLUR_FADE_DELAY * 19}>
          <HindiBlogSection />
        </BlurFade>
      </section>

      <footer className="flex flex-col sm:flex-row items-center justify-between gap-1 text-xs text-muted-foreground border-t pt-6">
        <p>Built for shivanshgupta.dev</p>
        <p>© {new Date().getFullYear()}</p>
      </footer>
    </main>
  );
}
