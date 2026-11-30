import type { ReactNode } from "react";

import { ContactLink } from "@/components/resume/ContactLink";
import type { Highlight } from "@/types/resume";

type BulletListProps = {
	items: readonly Highlight[];
};

const URL_PATTERN = /https?:\/\/[^\s<]+/g;
const TRAILING_PUNCTUATION = /[.,;:!?)]+$/;

function linkify(text: string): ReactNode {
	const nodes: ReactNode[] = [];
	let lastIndex = 0;

	for (const match of text.matchAll(URL_PATTERN)) {
		const start = match.index;
		const trimmed = match[0].replace(TRAILING_PUNCTUATION, "");

		if (start > lastIndex) {
			nodes.push(text.slice(lastIndex, start));
		}

		nodes.push(
			<ContactLink key={`${trimmed}-${start}`} href={trimmed}>
				{trimmed}
			</ContactLink>,
		);

		lastIndex = start + trimmed.length;
	}

	if (nodes.length === 0) {
		return text;
	}

	if (lastIndex < text.length) {
		nodes.push(text.slice(lastIndex));
	}

	return nodes;
}

function HighlightBody({ item }: { item: Highlight }) {
	if (typeof item === "string") {
		return linkify(item);
	}

	return (
		<>
			{linkify(item.text)}
			<ul className="mt-0.5 list-disc space-y-0.5 pl-5 marker:text-ink-muted">
				{item.items.map((nested) => (
					<li key={nested} className="pl-0.5 leading-snug">
						{linkify(nested)}
					</li>
				))}
			</ul>
		</>
	);
}

export function BulletList({ items }: BulletListProps) {
	return (
		<ul className="mt-1 list-disc space-y-0.5 pl-5 marker:text-ink-muted">
			{items.map((item) => (
				<li
					key={typeof item === "string" ? item : item.text}
					className="pl-0.5 leading-snug"
				>
					<HighlightBody item={item} />
				</li>
			))}
		</ul>
	);
}
