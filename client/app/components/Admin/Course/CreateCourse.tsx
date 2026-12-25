"use client";
import React, { useEffect, useState } from "react";
import CourseInformation from "./CourseInformation";
import CourseOptions from "./CourseOptions";
import CourseData from "./CourseData";
import CourseContent from "./CourseContent";
import CoursePreview from "./CoursePreview";
import { useCreateCourseMutation } from "../../../../redux/features/courses/coursesApi";
import toast from "react-hot-toast";
import { redirect } from "next/navigation";

type Props = {};

const CreateCourse = (props: Props) => {
	const [active, setActive] = useState(0);

	const [createCourse, { isLoading, isSuccess, error }] =
		useCreateCourseMutation();

	useEffect(() => {
		if (isSuccess) {
			toast.success("Course created successfully");
			redirect("/admin/courses");
		}
		if (error) {
			if ("data" in error) {
				const errorMessage = error as any;
				toast.error(errorMessage.data.message);
			}
		}
	}, [isLoading, isSuccess, error]);

	const [courseInfo, setCourseInfo] = useState({
		name: "",
		description: "",
		price: "",
		estimatedPrice: "",
		tags: "",
		level: "",
		categories:"",
		demoUrl: "",
		thumbnail: "",
	});

	const [benifits, setBenifits] = useState([{ title: "" }]);
	const [prerequisites, setPrerequisites] = useState([{ title: "" }]);
	const [courseContentData, setCourseContentData] = useState([
		{
			videoUrl: "",
			title: "",
			description: "",
			videoSection: "Untitled Section",
			videoLength: "",
			links: [
				{
					title: "",
					url: "",
				},
			],
			suggestion: "",
		},
	]);

	const [courseData, setCourseData] = useState({});
	console.log(courseData);
	const handleSubmit = async () => {
		// Format benefits Array
		const formattedBenefits = benifits.map((benifit) => ({
			title: benifit.title,
		}));
		// Format prerequisites Array
		const formattedPrerequisites = prerequisites.map((prerequisite) => ({
			title: prerequisite.title,
		}));
		// Format courseContent Array
		const formattedCourseContentData = courseContentData.map(
			(courseContent) => ({
				videoUrl: courseContent.videoUrl,
				title: courseContent.title,
				description: courseContent.description,
				videoLength: courseContent.videoLength,
				videoSection: courseContent.videoSection,
				links: courseContent.links.map((link) => ({
					title: link.title,
					url: link.url,
				})),
				suggestion: courseContent.suggestion,
			})
		);

		// Create Course data Object
		const data = {
			name: courseInfo.name,
			description: courseInfo.description,
			categories: courseInfo.categories,
			price: courseInfo.price,
			estimatedPrice: courseInfo.estimatedPrice,
			tags: courseInfo.tags,
			thumbnail: courseInfo.thumbnail,
			level: courseInfo.level,
			demoUrl: courseInfo.demoUrl,
			totalVideos: courseContentData.length,
			benifits: formattedBenefits,
			prerequisites: formattedPrerequisites,
			courseData: formattedCourseContentData,
		};

		setCourseData(data);
	};

	const handleCourseCreate = async (e: any) => {
		const data = courseData;
		if (!isLoading) {
			await createCourse(data);
		}
	};

	return (
		<div className="w-full flex min-h-screen">
			<div className="w-[80%]">
				{active === 0 && (
					<CourseInformation
						courseInfo={courseInfo}
						setCourseInfo={setCourseInfo}
						active={active}
						setActive={setActive}
					/>
				)}
				{active === 1 && (
					<CourseData
						benifits={benifits}
						setBenifits={setBenifits}
						prerequisites={prerequisites}
						setPrerequisites={setPrerequisites}
						active={active}
						setActive={setActive}
					/>
				)}
				{active === 2 && (
					<CourseContent
						courseContentData={courseContentData}
						setCourseContentData={setCourseContentData}
						active={active}
						setActive={setActive}
						handleSubmit={handleSubmit}
					/>
				)}
				{active === 3 && (
					<CoursePreview
						courseData={courseData}
						active={active}
						setActive={setActive}
						handleCourseCreate={handleCourseCreate}
					/>
				)}
			</div>
			<div className="w-[20%] mt-[100px] h-screen fixed z-[-1] top-16 right-0">
				<CourseOptions active={active} setActive={setActive} />
			</div>
		</div>
	);
};

export default CreateCourse;
