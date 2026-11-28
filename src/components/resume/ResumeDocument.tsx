import { AdditionalSkills } from "@/components/resume/AdditionalSkills";
import { BulletList } from "@/components/resume/BulletList";
import { CoreSkills } from "@/components/resume/CoreSkills";
import { ResumeHeader } from "@/components/resume/ResumeHeader";
import { ResumeSection } from "@/components/resume/ResumeSection";
import { RoleEntry } from "@/components/resume/RoleEntry";
import { formatDateRange } from "@/lib/format-date-range";
import type { Resume } from "@/types/resume";

type ResumeDocumentProps = {
	resume: Resume;
};

export function ResumeDocument({ resume }: ResumeDocumentProps) {
	return (
		<article className="resume-sheet">
			<ResumeHeader resume={resume} />

			<div className="resume-sections flex flex-col gap-1">
				<ResumeSection title="Profile">
					<p className="leading-resume">{resume.profile}</p>
				</ResumeSection>

				<ResumeSection title="Core Skills">
					<CoreSkills skills={resume.coreSkills} />
				</ResumeSection>

				<ResumeSection title="Professional Experience">
					<div className="flex flex-col gap-3">
						{resume.experience.map((role) => (
							<RoleEntry
								key={`${role.organization}-${role.title}`}
								title={role.title}
								organization={role.organization}
								location={role.location ?? ""}
								dateRange={formatDateRange(role.dates)}
								highlights={role.highlights}
							/>
						))}
					</div>
				</ResumeSection>

				<ResumeSection title="Education">
					<div className="flex flex-col gap-3">
						{resume.education.map((entry) => (
							<RoleEntry
								key={`${entry.institution}-${entry.credential}`}
								title={entry.credential}
								organization={entry.institution}
								location={entry.location ?? ""}
								dateRange={formatDateRange(entry.dates)}
								highlights={entry.details}
							/>
						))}
					</div>
				</ResumeSection>

				{resume.projects && resume.projects.length > 0 ? (
					<ResumeSection title="Selected Project">
						<div className="flex flex-col gap-3">
							{resume.projects.map((project) => (
								<article key={project.name} className="break-inside-avoid">
									<h3 className="font-bold text-ink">{project.name}</h3>
									<BulletList items={project.highlights} />
								</article>
							))}
						</div>
					</ResumeSection>
				) : null}

				<ResumeSection title="Additional Skills">
					<AdditionalSkills groups={resume.additionalSkills} />
				</ResumeSection>
			</div>
		</article>
	);
}
