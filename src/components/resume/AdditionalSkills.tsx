import type { SkillGroup } from "@/types/resume";

type AdditionalSkillsProps = {
	groups: readonly SkillGroup[];
};

export function AdditionalSkills({ groups }: AdditionalSkillsProps) {
	return (
		<div className="space-y-1">
			{groups.map((group) => (
				<p key={group.label} className="leading-resume">
					<span className="font-bold text-ink">{group.label}:</span>{" "}
					<span className="text-ink">{group.items.join(", ")}</span>
				</p>
			))}
		</div>
	);
}
