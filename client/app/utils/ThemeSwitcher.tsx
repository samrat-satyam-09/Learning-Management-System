"use client";
import React from "react";
import { useState, useEffect } from "react";
import { useTheme } from "next-themes";
import { BiSun, BiMoon } from "react-icons/bi";

export const ThemeSwitcher = () => {
	const [mounted, setMounted] = useState(false);
	const { theme, setTheme } = useTheme();
	useEffect(() => {
		setMounted(true);
	}, []);

	if (!mounted) {
		return null;
	}

	return (
		<div className="flex items-center justify-center mx-4">
			{theme === "light" ? (
				<BiMoon
					title="Switch to dark"
					className="cursor-pointer fill-black hover:fill-Pink duration-300 bg-[#BBDFF1]/20 hover:bg-[#BBDFF1]/50 rounded-[8px] border-2 border-pureGray/20 p-1"
					size={30}
					onClick={() => setTheme("dark")}
				/>
			) : (
				<BiSun
					title="Switch to light"
					className="cursor-pointer fill-white hover:fill-Pink duration-300 bg-slate-900 bg-gradient-to-tr from-slate-900/75 to-black/60 hover:bg-slate-800 rounded-[8px] border-2 border-pureGray/20 p-1"
					size={30}
					onClick={() => setTheme("light")}
				/>
			)}
		</div>
	);
};
