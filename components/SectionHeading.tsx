import type { ReactNode } from "react";

export default function SectionHeading({
  children,
  as: Tag = "h2",
  gradient = false,
}: {
  children: ReactNode;
  as?: "h1" | "h2" | "h3";
  gradient?: boolean;
}) {
  const size =
    Tag === "h1"
      ? "text-4xl sm:text-5xl lg:text-6xl"
      : Tag === "h2"
        ? "text-2xl sm:text-3xl"
        : "text-xl";

  const colorClass = gradient
    ? "bg-gradient-to-br from-foreground via-foreground/90 to-violet-300/70 bg-clip-text text-transparent"
    : "text-foreground";

  return (
    <Tag className={`${size} font-bold tracking-tight leading-tight ${colorClass}`}>
      {children}
    </Tag>
  );
}
