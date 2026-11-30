import type { Resume } from "@/types/resume";

export const resume: Resume = {
	name: "Brandon Slaa",
	location: "Brantford, ON",
	phone: {
		display: "226-678-8969",
		href: "tel:+12266788969",
	},
	email: "branslaa@gmail.com",
	profile:
		"Dependable, people-focused professional with seven years of client-facing and team leadership experience, currently completing an Honours degree in Psychology. Known for communicating clearly, learning new systems quickly, and keeping customers and teammates on track.",
	coreSkills: [
		"Client communication",
		"Customer service",
		"Active listening and empathy",
		"Written communication",
		"Conflict resolution",
		"Team leadership",
		"Teamwork",
		"Teaching and mentoring",
		"Training and onboarding",
		"Problem-solving",
		"Research and analysis",
		"Time management",
		"Reliability under deadlines",
	],
	experience: [
		{
		title: "Founder & Web Developer",
		organization: "the Third Developer",
		dates: {
			start: { year: 2023, month: 10 },
			end: "present",
		},
		highlights: [
			"Designed and developed full-stack web applications with React, Supabase, and modern CMS platforms, with an emphasis on maintainable architecture.",
			"Built custom tools for email marketing, video streaming, and content management that improved usability and automation across digital platforms.",
			"Implemented authentication, database structures, and API integrations for media uploads, analytics, and user engagement.",
			"Researched workflow and publishing systems, and developed personal projects exploring AI integrations, gamified learning, and data visualization.",
			"https://thethird.dev is my personal website and portfolio of my work.",
		],
		},
		{
		title: "Web Development Manager & Front-End Developer",
		organization: "RhinoActive | Red Rhino Inc.",
		location: "London, ON",
		dates: {
			start: { year: 2018, month: 2 },
			end: { year: 2023, month: 9 },
		},
		highlights: [
			"Managed a development team of junior, intermediate, and senior developers, running monthly check-ins and annual reviews and coaching team members at every level.",
			"Triaged incoming requests, prepared quotes, assigned work across the team, and presented estimates to the accounts team.",
			"Built and launched 84+ client websites (WordPress) from concept to launch, roughly one every three weeks.",
			"Maintained 112+ live client sites on a quarterly cycle, and managed site launches, domains, and server configuration.",
			"Introduced a React workflow and helped ship custom applications, including a CRM, an internal intranet with built-in chat, and HIPAA-compliant medical tools.",
			{
				text: "Some of my favourite sites that I developed:",
				items: [
					"https://londonresearchandcarepartners.com/",
					"https://vidacarbon.com/",
					"https://runkeeper.com/cms/",
					"https://md-lawyers.ca/",
					"https://dbinex.vercel.app (A freelance project)",
				],
			},
		],
		},
		{
		title: "Web Developer (Co-op)",
		organization: "Arcane",
		location: "London, ON",
		dates: {
			start: { year: 2017, month: 5 },
			end: { year: 2018, month: 1 },
		},
		highlights: [
			"Built fast, highly polished marketing sites for regional and national clients from supplied designs.",
			"Worked with senior developers on API integrations, business logic, and QA/unit testing in a Kanban Agile team.",
			"Identified inefficiencies in existing web applications, proposed solutions to team leads, and completed Google Mobile Sites certification.",
		],
		},
		{
		title: "Computer Programming Analyst (Co-op)",
		organization: "Fanshawe College",
		location: "London, ON",
		dates: 
			[
			{
				
				start: { year: 2015, month: 1 },
				end: { year: 2015, month: 5 },
			},
			{
				start: { year: 2015, month: 9 },
				end: { year: 2016, month: 1 },
			},

			],
		highlights: [
			"Built applications for the Office of the Registrar at Fanshawe College, automating manual tasks and providing them with tools to perform their work more efficiently.",
			"Wrote updates for the database, creating new stored procedures and views to improve the performance of the application.",
			"Practised Scrum in an Agile team.",
		],
		},
		{
		title: "Programming Tutor",
		organization: "Fanshawe College",
		location: "London, ON",
		dates: {
			start: { year: 2015, month: 5 },
			end: { year: 2016, month: 1 },
		},
		highlights: [
			"Tutored students in C++, C# and Java, helping them build their own applications, projects and study for exams.",
			"Assisted with course assignments and projects, and provided feedback on their progress.",
		],
		},
		{
		title: "Team Member",
		organization: "Tim Hortons",
		location: "Komoka, ON | Waterdown, ON",
		dates: [
			{
			start: { year: 2009, month: 8 },
			end: { year: 2011, month: 7 },
			},
			{
			start: { year: 2013, month: 4 },
			end: { year: 2014, month: 8 },
			},
		],
		highlights: [
			"Served high volumes of customers in a fast-paced environment, handling cash and POS transactions accurately.",
			"Was able to greet a majority of breakfast and lunch rush repeat customers by name, and build strong relationships with them.",
			"Opened and closed the store, following food-safety standards.",
			"Trusted with overnight baking shift, working independently to have product ready for morning rush.",
		],
		},
		{
		title: "Customer Service Representative",
		organization: "Stream Global Services",
		location: "London, ON",
		dates: {
			start: { year: 2011, month: 11 },
			end: { year: 2012, month: 12 },
		},
		highlights: [
			"Resolved account and technical issues for Bell Mobility customers by phone.",
			"Sold satellite TV packages, meeting individual and team targets.",
			"De-escalated frustrated and irate callers and retained accounts.",
		],
		}
	],
	education: [
		{
		credential: "Bachelor of Arts (Hons) Specialized Psychology (with thesis) online",
		institution: "Laurentian University",
		location: "Sudbury, ON",
		dates: {
			start: { year: 2023, month: 9 },
			end: "expected graduation 2027",
		},
		details: [
			"Baxter & Alma Ricard Foundation Bursary for Academic Achievement.",
		],
		},
		{
		credential: "Computer Programming Analyst (Co-op Endorsed Diploma)",
		institution: "Fanshawe College",
		location: "London, ON",
		dates: {
			start: { year: 2014, month: 9 },
			end: { year: 2017, month: 12 },
		},
		details: [
			"Dean's List for Academic Excellence.",
			"London Life Bursary for Academic Achievement.",
		],
		},
	],
	additionalSkills: [
		{
		  label: "Office and Productivity",
		  items: [
			"Microsoft Word",
			"Microsoft Excel",
			"Microsoft PowerPoint",
			"Microsoft Outlook",
			"Google Docs",
			"Google Sheets",
			"Google Slides",
			"Gmail",
		  ],
		},
		{
		  label: "Technology",
		  items: [
			"JavaScript",
			"React",
			"Node.js",
			"HTML/CSS",
			"PHP",
			"SQL",
			"WordPress",
			"Git",
		  ],
		},
		{
		  label: "Design and Media",
		  items: [
			"Adobe Photoshop",
			"Adobe Lightroom",
		  ],
		},
		{
		  label: "Research and Reporting",
		  items: [
			"Data visualization",
			"Analytics",
			"Technical writing",
		  ],
		},
	  ],
};
