import type { Metadata, Viewport } from "next";
import { Inter, Source_Serif_4 } from "next/font/google";
import "./globals.css";

const inter = Inter({
	subsets: ["latin"],
	variable: "--font-inter",
	display: "swap",
});

const sourceSerif = Source_Serif_4({
	subsets: ["latin"],
	variable: "--font-source-serif",
	display: "swap",
});

export const metadata: Metadata = {
	title: "Brandon Slaa — Resume",
	description:
		"Resume of Brandon Slaa, a web developer transitioning into psychology.",
	authors: [{ name: "Brandon Slaa" }],
};

export const viewport: Viewport = {
	colorScheme: "light",
	themeColor: "#ffffff",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
	return (
		<html
			lang="en-CA"
			className={`${inter.variable} ${sourceSerif.variable} h-full antialiased`}
		>
			<body className="min-h-full font-sans">{children}</body>
		</html>
	);
}
