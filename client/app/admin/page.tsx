"use client";
import React from "react";
import Heading from "../utils/Heading";
import AdminSidebar from "../components/Admin/sidebar/AdminSidebar";
import AdminProtected from "../hooks/adminProtected";
import AdminDashboard from "../components/Admin/AdminDashboard"

type Props = {};

const Page = (props: Props) => {

	return (
		<div>
			<AdminProtected>
				<Heading
					title="GrowthUpSkills-Admin"
					description="GrowthUpSkills is a platform for students to grow their skills and improve their performance by helping from teachers"
					keywords="Programming, Web Development, Functional Programming, Software Development, Mobile Application Development Full-Stack Applications, MERN, Machine Learning, Artificial-Intelligence, Robotics"
				/>
				<div className="flex">
					<div className="1500px:w-[16%] w-1/5">
						<AdminSidebar />
					</div>
					<div className="w-[84%]">
                  <AdminDashboard/>
               </div>
				</div>
			</AdminProtected>
		</div>
	);
};

export default Page;
