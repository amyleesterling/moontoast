import { cn } from "@/lib/utils";

type SectionHeadingProps = {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  align?: "left" | "center";
  tone?: "default" | "light";
  className?: string;
};

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = "left",
  tone = "default",
  className,
}: SectionHeadingProps) {
  const alignment = align === "center" ? "text-center items-center" : "text-left";
  const titleTone = tone === "light" ? "text-white" : "text-midnight";
  const subtitleTone =
    tone === "light" ? "text-white/76" : "text-midnight/78";
  const eyebrowTone = tone === "light" ? "text-moon" : "text-amber";

  return (
    <div className={cn("flex flex-col gap-4", alignment, className)}>
      {eyebrow ? (
        <span
          className={cn(
            "text-sm font-semibold uppercase tracking-[0.28em]",
            eyebrowTone,
          )}
        >
          {eyebrow}
        </span>
      ) : null}
      <h2
        className={cn(
          "max-w-3xl text-balance font-story text-4xl leading-tight md:text-5xl",
          titleTone,
        )}
      >
        {title}
      </h2>
      {subtitle ? (
        <p className={cn("max-w-3xl text-lg leading-8 md:text-xl", subtitleTone)}>
          {subtitle}
        </p>
      ) : null}
    </div>
  );
}
