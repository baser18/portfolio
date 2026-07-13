import type { SkillGroup, SkillLevel } from "@/content/types";

const levelStyle: Record<SkillLevel, string> = {
  confident:
    "border-violet-500/30 bg-violet-500/10 text-violet-300",
  working:
    "border-blue-500/30 bg-blue-500/10 text-blue-300",
  learning:
    "border-cyan-500/30 bg-cyan-500/10 text-cyan-300",
};

const levelLabel: Record<SkillLevel, string> = {
  confident: "Confident",
  working: "Working knowledge",
  learning: "Learning",
};

export default function SkillList({ groups }: { groups: SkillGroup[] }) {
  return (
    <div className="grid gap-8 sm:grid-cols-3">
      {groups.map((group) => (
        <div key={group.heading}>
          <h3 className="mb-3 text-xs font-semibold uppercase tracking-widest text-muted">
            {group.heading}
          </h3>
          <ul className="flex flex-wrap gap-2">
            {group.skills.map((skill) => (
              <li key={skill.name}>
                <span
                  className={`inline-flex items-center rounded-full border px-3 py-1 text-sm font-medium ${levelStyle[skill.level]}`}
                >
                  {skill.name}
                  <span className="sr-only"> — {levelLabel[skill.level]}</span>
                </span>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
