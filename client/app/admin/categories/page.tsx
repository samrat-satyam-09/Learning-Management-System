"use client";
import AdminDashboard from "../../components/Admin/AdminDashboard";
import AdminSidebar from "../../components/Admin/sidebar/AdminSidebar";
import AdminProtected from "../../hooks/adminProtected";
import Heading from "../../utils/Heading";
import React from "react";
import EditCategories from "../../components/Admin/Customization/EditCategories";

type Props = {};

const Page = (props: Props) => {
	return (
		<div>
			<AdminProtected>
				<Heading
					title="GrowthUpSkills-Admin/HeroPages"
					description="GrowthUpSkills is a platform for students to grow their skills and improve their performance by helping from teachers"
					keywords="Programming, Web Development, Functional Programming, Software Development, Mobile Application Development Full-Stack Applications, MERN, Machine Learning, Artificial-Intelligence, Robotics"
				/>
				<div className="flex min-h-screen">
					<div className="1500px:w-[16%] w-[20%]">
						<AdminSidebar />
					</div>
					<div className="w-[80%]">
						<AdminDashboard />
						<EditCategories />
					</div>
				</div>
			</AdminProtected>
		</div>
	);
};

export default Page;
