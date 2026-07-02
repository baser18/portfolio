import type { ReactNode } from "react";

export default function SectionHeading({
  children,
  as: Tag = "h2",
}: {
  children: ReactNode;
  as?: "h1" | "h2" | "h3";
}) {
  const size =
    Tag === "h1"
      ? "text-3xl sm:text-4xl"
      : Tag === "h2"
        ? "text-2xl"
        : "text-lg";
  return (
    <Tag className={`${size} font-semibold tracking-tight text-foreground`}>
      {children}
    </Tag>
  );
}
