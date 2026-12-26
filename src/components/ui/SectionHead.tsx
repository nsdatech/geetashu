import { Fragment, type ReactNode } from "react";
import { parseAccent } from "@/lib/accent";
import { cn } from "@/lib/cn";
import { Eyebrow } from "./Eyebrow";

type Tone = "light" | "dark";

/** Renders "One standard of *comfort.*" with the starred words in italic cognac. */
export function AccentText({
  children,
  tone = "light",
}: {
  children: string;
  tone?: Tone;
}) {
  return parseAccent(children).map((line, i) => (
    <Fragment key={i}>
      {i > 0 && <br />}
      {line.map((part, j) =>
        part.accent ? (
          <em
            key={j}
            className={tone === "dark" ? "text-cog-300" : "text-cog-500"}
          >
            {part.text}
          </em>
        ) : (
          part.text
        ),
      )}
    </Fragment>
  ));
}

type SectionHeadProps = {
  eyebrow?: string;
  /** `*word*` becomes the italic cognac accent, `\n` a line break. */
  title: string;
  lead?: ReactNode;
  /** Usually a <TextLink>. Sits bottom-right on desktop, below the text on mobile. */
  action?: ReactNode;
  align?: "left" | "center";
  tone?: Tone;
  as?: "h1" | "h2" | "h3";
  id?: string;
  className?: string;
};

export function SectionHead({
  eyebrow,
  title,
  lead,
  action,
  align = "left",
  tone = "light",
  as: Heading = "h2",
  id,
  className,
}: SectionHeadProps) {
  const center = align === "center";

  return (
    <div
      className={cn(
        "mb-9 flex flex-col gap-4.5 lg:mb-14",
        center
          ? "items-center text-center"
          : "lg:flex-row lg:items-end lg:justify-between lg:gap-10",
        className,
      )}
    >
      <div className={cn(center && "flex flex-col items-center")}>
        {eyebrow && <Eyebrow tone={tone}>{eyebrow}</Eyebrow>}
        <Heading
          id={id}
          className={cn(
            "font-serif text-h2 text-balance",
            eyebrow && "mt-4.5",
            tone === "dark" ? "text-on-dark" : "text-esp-950",
          )}
        >
          <AccentText tone={tone}>{title}</AccentText>
        </Heading>
        {lead && (
          <p
            className={cn(
              "mt-4 max-w-130 text-body md:text-lead",
              tone === "dark" ? "text-on-dark-muted" : "text-muted",
            )}
          >
            {lead}
          </p>
        )}
      </div>
      {action}
    </div>
  );
}
