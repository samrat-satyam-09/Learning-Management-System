"use client";
import { Poppins } from "next/font/google";
import { Josefin_Sans } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "./utils/theme-provider";
import { Toaster } from "react-hot-toast";
import { Providers } from "./Provider";
import { SessionProvider } from "next-auth/react";
import React, { ReactNode } from "react";
import { useLoadUserQuery } from "@/redux/features/api/apiSlice";
import Loader from "./components/Loader/Loader";
import Head from "next/head";

const poppins = Poppins({
	subsets: ["latin"],
	weight: ["400", "500", "600", "700"],
	variable: "--font-Poppins",
});

const josefin = Josefin_Sans({
	subsets: ["latin"],
	weight: ["400", "500", "600", "700"],
	variable: "--font-Josefin",
});

export default function RootLayout({
	children,
}: {
	children: React.ReactNode;
}) {
	return (
		<html lang="en" suppressHydrationWarning>
			<Head>
				<link rel="icon" href="/favicon.ico" sizes="any" />
			</Head>
			<body
				className={`${poppins.variable} ${josefin.variable} dark:bg-slate-900 bg-[#BBDFF1] bg-no-repeat dark:bg-gradient-to-b dark:from-slate-900 dark:to-black/80 bg-gradient-to-b from-[#bbdff122] to-slate-100 border-b dark:border-[#161432a0] border-[#cacaca40] shadow-sm duration-300`}
			>
				<Providers>
					<SessionProvider>
						<ThemeProvider attribute="class" defaultTheme="system" enableSystem>
							<Custom>{children}</Custom>
							<Toaster position="top-center" reverseOrder={false} />
						</ThemeProvider>
					</SessionProvider>
				</Providers>
			</body>
		</html>
	);
}

const Custom: React.FC<{ children: React.ReactNode }> = ({ children }) => {
	const { isLoading } = useLoadUserQuery({});

	return <>{isLoading ? <Loader /> : children}</>;
};
