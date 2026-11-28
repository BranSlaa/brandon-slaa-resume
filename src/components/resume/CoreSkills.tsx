type CoreSkillsProps = {
	skills: readonly string[];
};

export function CoreSkills({ skills }: CoreSkillsProps) {
	return <p className="leading-resume text-ink">{skills.join(" • ")}</p>;
}
