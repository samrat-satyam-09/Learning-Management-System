"use client";
import React from "react";
import AdminSidebar from "../../../components/Admin/sidebar/AdminSidebar";
import Heading from "../../../../app/utils/Heading";
import DashboardHeader from "../../../components/Admin/DashboardHeader";
import EditCourse from "../../../components/Admin/Course/EditCourse";

type PageParams = {
	id: string;
};

const Page = ({ params }: { params: Promise<PageParams> }) => {
	const { id } = React.use(params);

	return (
		<div>
			<Heading
				title={`GrowthUpSkills-Admin/EditCourse`}
				description="GrowthUpSkills is a platform for students to grow their skills and improve their performance by helping from teachers"
				keywords="Programming, Web Development, Functional Programming, Software Development, Mobile Application Development Full-Stack Applications, MERN, Machine Learning, Artificial-Intelligence, Robotics"
			/>

			{/* Add your page content here */}
			<div className="flex">
				<div className="1500px:w-[16%] w-1/5">
					<AdminSidebar />
				</div>
				<div className="w-[84%]">
					<DashboardHeader />
					{/* <CreateCourse /> */}
					<EditCourse id={id} />
				</div>
			</div>
		</div>
	);
};

export default Page;
