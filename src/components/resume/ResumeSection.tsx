import type { ReactNode } from "react";

type ResumeSectionProps = {
	title: string;
	children: ReactNode;
};

export function ResumeSection({ title, children }: ResumeSectionProps) {
	return (
		<section>
			<h2 className="break-after-avoid border-l-accent px-3 py-1 text-resume-section font-bold tracking-section uppercase">
				{title}
			</h2>
			<div className="px-3 pt-2 pb-2.5">{children}</div>
		</section>
	);
}
