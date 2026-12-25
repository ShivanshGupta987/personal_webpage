import BlurFade from "@/components/magicui/blur-fade";
import SectionLabel from "@/components/section/section-label";
import {
  Timeline,
  TimelineConnectItem,
  TimelineItem,
} from "@/components/timeline";
import { DATA } from "@/data/resume";
import { GraduationCapIcon, TrophyIcon } from "lucide-react";

const BLUR_FADE_DELAY = 0.04;

function Dot({ children }: { children: React.ReactNode }) {
  return (
    <div className="size-10 bg-card z-10 shrink-0 flex items-center justify-center border rounded-full shadow ring-2 ring-border text-muted-foreground">
      {children}
    </div>
  );
}

export default function ExperienceSection() {
  return (
    <div className="flex min-h-0 flex-col gap-y-14">
      <div className="flex flex-col gap-y-6">
        <BlurFade delay={BLUR_FADE_DELAY * 13}>
          <SectionLabel label="Responsibility" title="Teaching Assistant" />
        </BlurFade>
        <BlurFade delay={BLUR_FADE_DELAY * 14}>
          <Timeline>
            {DATA.responsibilities.map((item) => (
              <TimelineItem
                key={item.title}
                className="w-full flex items-start justify-between gap-6 sm:gap-10"
              >
                <TimelineConnectItem className="flex items-start justify-center">
                  <Dot>
                    <GraduationCapIcon className="size-4" aria-hidden />
                  </Dot>
                </TimelineConnectItem>
                <div className="flex flex-1 flex-col justify-start gap-2 min-w-0">
                  <time className="text-xs text-muted-foreground tabular-nums">
                    {item.start} - {item.end}
                  </time>
                  <h3 className="font-semibold leading-none">{item.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </TimelineItem>
            ))}
          </Timeline>
        </BlurFade>
      </div>

      <div className="flex flex-col gap-y-6">
        <BlurFade delay={BLUR_FADE_DELAY * 15}>
          <SectionLabel
            label="Achievements"
            title="Competitive Coding profile"
          />
        </BlurFade>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {DATA.achievements.map((item, id) => (
            <BlurFade
              key={item.title}
              delay={BLUR_FADE_DELAY * 16 + id * 0.05}
            >
              <div className="flex items-center gap-3 border rounded-xl p-4 bg-card">
                <Dot>
                  <TrophyIcon className="size-4" aria-hidden />
                </Dot>
                <div className="flex flex-col gap-1 min-w-0">
                  <h3 className="font-semibold leading-none">{item.title}</h3>
                  <p className="text-sm text-muted-foreground">{item.detail}</p>
                </div>
              </div>
            </BlurFade>
          ))}
        </div>
      </div>
    </div>
  );
}
