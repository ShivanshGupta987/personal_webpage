import { Badge } from "@/components/ui/badge";
import { Icons } from "@/components/icons";
import { cn } from "@/lib/utils";
import { ArrowUpRight } from "lucide-react";
import Markdown from "react-markdown";

interface Props {
  title: string;
  href?: string;
  category: string;
  description: string;
  tags: readonly string[];
  className?: string;
}

export function ProjectCard({
  title,
  href,
  category,
  description,
  tags,
  className,
}: Props) {
  return (
    <div
      className={cn(
        "relative flex flex-col h-full border border-border rounded-xl overflow-hidden bg-card transition-all duration-200",
        href && "hover:ring-2 hover:ring-muted",
        className
      )}
    >
      <div className="p-6 flex flex-col gap-3 flex-1">
        <div className="flex items-start justify-between gap-2">
          <div className="flex flex-col gap-1">
            <span className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
              {category}
            </span>
            <h3 className="font-semibold">
              {href ? (
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="after:absolute after:inset-0 focus-visible:outline-none focus-visible:underline"
                >
                  {title}
                </a>
              ) : (
                title
              )}
            </h3>
          </div>
          {href && (
            <span className="flex items-center gap-1 text-muted-foreground">
              <Icons.github className="h-4 w-4" aria-hidden />
              <ArrowUpRight className="h-4 w-4" aria-hidden />
            </span>
          )}
        </div>
        <div className="text-sm flex-1 prose max-w-full text-pretty font-sans leading-relaxed text-muted-foreground dark:prose-invert prose-p:my-2">
          <Markdown>{description}</Markdown>
        </div>
        {tags.length > 0 && (
          <div className="flex flex-wrap gap-1 mt-auto">
            {tags.map((tag) => (
              <Badge
                key={tag}
                className="text-[11px] font-medium border border-border h-6 w-fit px-2"
                variant="outline"
              >
                {tag}
              </Badge>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
