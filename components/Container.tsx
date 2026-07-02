import type { ReactNode } from "react";

/** Centres content and applies consistent horizontal padding. */
export default function Container({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={`mx-auto w-full max-w-3xl px-5 sm:px-6 ${className}`}>
      {children}
    </div>
  );
}
