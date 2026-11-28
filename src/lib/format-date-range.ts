import type { DateRange, DateRanges } from "@/types/resume";

const RANGE_SEPARATOR = "—";
const RANGE_LIST_SEPARATOR = ", ";

function formatEnd(end: DateRange["end"]): string {
	if (typeof end === "string") {
		return end === "present" ? "Present" : end;
	}

	return String(end.year);
}

function formatSingleDateRange(range: DateRange): string {
	const startYear = String(range.start.year);

	return `${startYear}${RANGE_SEPARATOR}${formatEnd(range.end)}`;
}

export function formatDateRange(ranges: DateRanges): string {
	const list = Array.isArray(ranges) ? ranges : [ranges];

	return list.map(formatSingleDateRange).join(RANGE_LIST_SEPARATOR);
}
