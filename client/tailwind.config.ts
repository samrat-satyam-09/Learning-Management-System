import type { Config } from "tailwindcss";

const config: Config = {
	content: [
		"./pages/**/*.{js,ts,jsx,tsx,mdx}",
		"./components/**/*.{js,ts,jsx,tsx,mdx}",
		"./app/**/*.{js,ts,jsx,tsx,mdx}",
	],
	darkMode: ["class"],
	theme: {
		extend: {
			colors: {
				Insta: "#DA437A",
				Pink: "#fc3c44",
				DarkPink: "#0F0617",
				green: "#008000",
				Red: "FF0000",
				dark: "#0F0618",
				header: "#1A0C27",
				sidebar: "#23112B",
				hoverd: "#301C33",
				hoverl: "#F0F6F9",
				hoverl2: "#caced1",
				light: "#F9FAFB",
				pureGray: "#808080",
				Gray: "#D9D9D9",
				blue: "#0A66C2",
				yellow: "#FDC800",
				visiblityClour: "#212121",
				primary: "#B63E96", // 240,86,199
				primaryDark: "#58E6D9", // 80,230,217
				
			},
			fontFamily: {
				Poppins: ["var(--font-Poppins)"],
				Josefin: ["var(--font-Josefin)"],
			},
			backgroundImage: {
				"gredient-radial": "radial-gradient(var(--tw-gradient-stops))",
				"gredient-conic":
					"conic-gradient(from 180 at 50% 50%, var(--tw-gradient-stops))",
			},
			screens: {
				"1500px": "1500px",
				"1300px": "1300px",
				"1200px": "1200px",
				"1100px": "1100px",
				"1000px": "1000px",
				"900px": "900px",
				"800px": "800px",
				"700px": "700px",
				"600px": "600px",
				"500px": "500px",
				"400px": "400px",
			},
		},
	},
	plugins: [],
};

export default config;
