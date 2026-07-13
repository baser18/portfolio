import type { ProjectStatus } from "@/content/types";

const config: Record<
  ProjectStatus,
  { label: string; dot: string; badge: string }
> = {
  live: {
    label: "Live",
    dot: "bg-emerald-400",
    badge: "border-emerald-500/30 bg-emerald-500/10 text-emerald-400",
  },
  "in-development": {
    label: "In development",
    dot: "bg-amber-400",
    badge: "border-amber-500/30 bg-amber-500/10 text-amber-400",
  },
  "case-study": {
    label: "Case study",
    dot: "bg-blue-400",
    badge: "border-blue-500/30 bg-blue-500/10 text-blue-400",
  },
};

export default function StatusBadge({ status }: { status: ProjectStatus }) {
  const { label, dot, badge } = config[status];
  return (
    <span
      className={`inline-flex shrink-0 items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-medium ${badge}`}
    >
      <span aria-hidden="true" className={`h-1.5 w-1.5 rounded-full ${dot}`} />
      {label}
    </span>
  );
}
