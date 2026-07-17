import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type Props = {
  id?: string;
  eyebrow?: string;
  title: ReactNode;
  highlight?: ReactNode;
  description?: ReactNode;
  align?: "left" | "center";
  className?: string;
};

const SectionHeading = ({
  id,
  eyebrow,
  title,
  highlight,
  description,
  align = "center",
  className,
}: Props) => (
  <div
    className={cn(
      "mb-12",
      align === "center" ? "text-center mx-auto max-w-2xl" : "max-w-2xl",
      className,
    )}
  >
    {eyebrow && <p className="text-mono-eyebrow mb-3">{eyebrow}</p>}
    <h2
      id={id}
      className="text-3xl sm:text-4xl font-bold tracking-tight"
    >
      {title}
      {highlight ? <> <span className="text-primary">{highlight}</span></> : null}
    </h2>
    {description ? (
      <p className="mt-3 text-muted-foreground leading-relaxed">{description}</p>
    ) : null}
  </div>
);

export default SectionHeading;