export const navigation = {
	brand: "DOSSIER",
	cta: {
		label: "Let's Talk",
		href: "#contact",
	},
	items: [
		{
			label: "Home",
			href: "/",
			children: [
				{ label: "Overview", href: "/" },
				{ label: "Contact", href: "#contact" },
			],
		},
		{ label: "About", href: "#about" },
		{ label: "Works", href: "#experience" },
		{ label: "Services", href: "#skills" },
		{
			label: "Pages",
			href: "#",
			children: [
				{ label: "About", href: "#about" },
				{ label: "Experience", href: "#experience" },
				{ label: "Skills", href: "#skills" },
			],
		},
	],
};
