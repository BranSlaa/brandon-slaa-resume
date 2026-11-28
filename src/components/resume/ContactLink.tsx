type ContactLinkProps = {
	href: string;
	children: string;
};

export function ContactLink({ href, children }: ContactLinkProps) {
	const isExternal = href.startsWith("http://") || href.startsWith("https://");

	return (
		<a
			href={href}
			className="text-inherit underline decoration-stone-300 underline-offset-2 transition-colors hover:text-burgundy hover:decoration-burgundy print:no-underline"
			{...(isExternal
				? { target: "_blank", rel: "noopener noreferrer" }
				: {})}
		>
			{children}
		</a>
	);
}
