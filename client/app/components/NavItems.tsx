import Image from "next/image";
import Link from "next/link";
import React from "react";

export const navItemsData = [
	{
		name: "Home",
		url: "/",
	},
	{
		name: "Courses",
		url: "/courses",
	},
	{
		name: "About",
		url: "/about",
	},
	{
		name: "Policy",
		url: "/policy",
	},
	{
		name: "FAQ",
		url: "/faq",
	},
];

type Props = {
	activeItem: number;
	isMobile: boolean;
};

const NavItems: React.FC<Props> = ({ activeItem, isMobile }) => {
	return (
		<>
			<div className="hidden 800px:flex">
				{navItemsData &&
					navItemsData.map((i, index) => (
						<Link href={`${i.url}`} key={index} passHref>
							<span
								className={`${
									activeItem === index
										? "dark:text-Pink text-Pink font-semibold dark:font-normal"
										: "dark:text-light duration-200 dark:hover:!text-Pink text-black hover:text-Pink font-medium"
								} text-[18px] px-4 py-1 font-Poppins font-[400]`}
							>
								{i.name}
							</span>
						</Link>
					))}
			</div>
			{/* Moblie Screen */}
			{isMobile && (
				<div className="800px:hidden mt-5 text-center">
					{navItemsData &&
						navItemsData.map((i, index) => (
							<Link href={`${i.url}`} key={index}>
								<span
									className={`${
										activeItem === index
											? "dark:text-Pink text-Pink font-semibold dark:font-normal"
											: "dark:text-light duration-200 dark:hover:text-Pink text-black hover:text-Pink font-medium"
									} block my-5 p-1 text-[15px] font-Poppins font-[400]`}
								>
									{i.name}
								</span>
							</Link>
						))}
				</div>
			)}
		</>
	);
};

export default NavItems;
