"use client";
import Protected from "../hooks/useProtected";
import React, { FC, useState } from "react";
import Header from "../components/Header";
import Heading from "../utils/Heading";
import Profile from "../components/Profile/Profile";
import { useSelector } from "react-redux";

type Props = {};

const Page: FC<Props> = (props) => {
	const [open, setOpen] = useState(false);
	const [activeItem, setActiveItem] = useState(0);
	const [route, setRoute] = useState("Login");
	const { user } = useSelector((state: any) => state.auth);

	return (
		<div>
			<Protected>
				<Heading
					title={`GrowthUpSkills-${user?.name}/Profile`}
					description="GrowthUpSkills is a platform for students to grow their skills and improve their performance by helping from teachers"
					keywords="Programming, Web Development, Functional Programming, Software Development, Mobile Application Development Full-Stack Applications, MERN, Machine Learning, Artificial-Intelligence, Robotics"
				/>
				<div className="dark:bg-gradient-to-b dark:from-slate-900 dark:to-black/80 bg-gradient-to-b from-[#bbdff122] to-slate-100">
					<Header
						open={open}
						setOpen={setOpen}
						activeItem={activeItem}
						setRoute={setRoute}
						route={route}
					/>
				</div>

				<Profile user={user} />
			</Protected>
		</div>
	);
};

export default Page;
