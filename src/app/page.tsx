import { PrintToolbar } from "@/components/resume/PrintToolbar";
import { ResumeDocument } from "@/components/resume/ResumeDocument";
import { resume } from "@/data/resume";

export default function HomePage() {
	return (
		<div className="flex min-h-full flex-col items-center overflow-x-auto bg-stone-200 px-4 py-8 print:block print:min-h-0 print:overflow-visible print:bg-white print:p-0">
			<PrintToolbar />
			<ResumeDocument resume={resume} />
		</div>
	);
}
