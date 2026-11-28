"use client";

export function PrintToolbar() {
	return (
		<div className="print:hidden mb-6 flex w-letter max-w-full flex-col items-start justify-between gap-3 rounded-lg border border-stone-300 bg-white px-4 py-3 text-sm text-ink shadow-sm sm:flex-row sm:items-center">
			<p className="leading-snug text-ink-muted">
				Sized for US Letter (8.5 × 11 in). In the print dialog, choose{" "}
				<span className="font-medium text-ink">Save as PDF</span>, turn off
				headers and footers, and leave margins on default.
			</p>
			<button
				type="button"
				onClick={() => window.print()}
				className="shrink-0 rounded-md bg-burgundy px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-burgundy-dark"
			>
				Print / Save as PDF
			</button>
		</div>
	);
}
