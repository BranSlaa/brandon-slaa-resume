import { ContactLink } from "@/components/resume/ContactLink";
import type { Resume } from "@/types/resume";

type ResumeHeaderProps = {
	resume: Pick<
		Resume,
		"name" | "location" | "phone" | "email" | "website" | "linkedin"
	>;
};

export function ResumeHeader({ resume }: ResumeHeaderProps) {
	return (
		<header className="break-inside-avoid pb-3">
			<h1 className="border-l-accent border-burgundy pl-3 font-serif text-resume-name leading-none font-bold tracking-wide text-burgundy uppercase">
				{resume.name}
			</h1>
			<div className="mt-2 pl-3 text-resume-contact leading-snug text-ink-muted">
				<p>
					{resume.location}
					{" | "}
					<ContactLink href={resume.phone.href}>
						{resume.phone.display}
					</ContactLink>
					{" | "}
					<ContactLink href={`mailto:${resume.email}`}>
						{resume.email}
					</ContactLink>
				</p>
				<p>
					{resume.website && (
						<>
							<ContactLink href={resume.website.href}>
								{resume.website.display}
							</ContactLink>
							{" | "}
						</>
					)}
					{resume.linkedin ? (
						<>
							{" | "}
							<ContactLink href={resume.linkedin.href}>
								{resume.linkedin.display}
							</ContactLink>
						</>
					) : null}
				</p>
			</div>
		</header>
	);
}
