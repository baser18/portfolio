import type { SkillGroup, SkillLevel } from "@/content/types";

const levelLabel: Record<SkillLevel, string> = {
  confident: "Confident",
  working: "Working knowledge",
  learning: "Learning",
};

export default function SkillList({ groups }: { groups: SkillGroup[] }) {
  return (
    <div className="grid gap-6 sm:grid-cols-3">
      {groups.map((group) => (
        <div key={group.heading}>
          <h3 className="text-sm font-semibold text-foreground">
            {group.heading}
          </h3>
          <ul className="mt-2 space-y-1.5">
            {group.skills.map((skill) => (
              <li key={skill.name} className="text-sm text-muted">
                <span className="text-foreground">{skill.name}</span>
                <span className="sr-only">, </span>
                <span className="block text-xs">{levelLabel[skill.level]}</span>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
