import { BulletList } from "@/components/resume/BulletList";
import type { Highlight } from "@/types/resume";

type RoleEntryProps = {
	title: string;
	organization: string;
	location: string;
	dateRange: string;
	highlights?: readonly Highlight[];
};

export function RoleEntry({
	title,
	organization,
	location,
	dateRange,
	highlights,
}: RoleEntryProps) {
	return (
		<article className="break-inside-avoid">
			<div className="flex items-baseline justify-between gap-4">
				<h3 className="min-w-0 font-bold text-ink">{title}</h3>
				<p className="shrink-0 text-ink-muted">{dateRange}</p>
			</div>
			<p className="text-ink-muted">
				{organization}
				{location && `, ${location}`}
			</p>
			{highlights && highlights.length > 0 ? (
				<BulletList items={highlights} />
			) : null}
		</article>
	);
}
