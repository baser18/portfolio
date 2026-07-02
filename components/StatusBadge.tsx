import type { ProjectStatus } from "@/content/types";

const labels: Record<ProjectStatus, string> = {
  live: "Live",
  "in-development": "In development",
  "case-study": "Case study",
};

export default function StatusBadge({ status }: { status: ProjectStatus }) {
  return (
    <span className="inline-flex items-center rounded-full border border-border bg-card px-2.5 py-0.5 text-xs font-medium text-muted">
      {labels[status]}
    </span>
  );
}
