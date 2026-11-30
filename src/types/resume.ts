export type CalendarMonth = {
	year: number;
	month: number;
};

export type DateRange = {
	start: CalendarMonth;
	end: CalendarMonth | string;
};

/** One continuous stretch, or several when the same role was held with a break. */
export type DateRanges = DateRange | readonly DateRange[];

export type ExternalLink = {
	display: string;
	href: string;
};

export type PhoneContact = ExternalLink;

export type Highlight =
	| string
	| {
			text: string;
			items: readonly string[];
	  };

export type ExperienceEntry = {
	title: string;
	organization: string;
	location?: string;
	dates: DateRanges;
	highlights: readonly Highlight[];
};

export type EducationEntry = {
	credential: string;
	institution: string;
	location?: string;
	dates: DateRanges;
	details?: readonly string[];
};

export type ProjectEntry = {
	name: string;
	highlights: readonly string[];
};

export type SkillGroup = {
	label: string;
	items: readonly string[];
};

export type Resume = {
	name: string;
	location: string;
	phone: PhoneContact;
	email: string;
	website?: ExternalLink;
	linkedin?: ExternalLink;
	profile: string;
	coreSkills: readonly string[];
	experience: readonly ExperienceEntry[];
	education: readonly EducationEntry[];
	projects?: readonly ProjectEntry[];
	additionalSkills: readonly SkillGroup[];
};
