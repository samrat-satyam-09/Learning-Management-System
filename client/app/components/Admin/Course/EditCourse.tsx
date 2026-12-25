"use client";
import React, { FC, useEffect, useState, useRef } from "react";
import CourseInformation from "./CourseInformation";
import CourseOptions from "./CourseOptions";
import CourseData from "./CourseData";
import CourseContent from "./CourseContent";
import CoursePreview from "./CoursePreview";
import {
	useEditCourseMutation,
	useGetAllCoursesQuery,
} from "../../../../redux/features/courses/coursesApi";
import toast from "react-hot-toast";
import { redirect } from "next/navigation";

type Props = {
	id: string;
};

const EditCourse: FC<Props> = ({ id }) => {
	const [active, setActive] = useState(0);
	const initialized = useRef(false);

	const [editCourse, { isSuccess, error }] = useEditCourseMutation();

	const { data } = useGetAllCoursesQuery(
		{},
		{ refetchOnMountOrArgChange: true }
	);

	const editCourseData = data?.courses?.find((i: any) => i._id === id);

	// ─── Redirect / Error handling ─────────────────────────────────────────────
	useEffect(() => {
		if (isSuccess) {
			toast.success("Course updated successfully!");
			redirect("/admin/courses");
		}
		if (error && "data" in error) {
			const err = error as any;
			toast.error(err?.data?.message ?? "Something went wrong!");
		}
	}, [isSuccess, error]);

	// ─── State ─────────────────────────────────────────────────────────────────
	const [courseInfo, setCourseInfo] = useState({
		name: "",
		description: "",
		price: "",
		estimatedPrice: "",
		tags: "",
		level: "",
		categories: "",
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
			links: [{ title: "", url: "" }],
			suggestion: "",
		},
	]);
	const [courseData, setCourseData] = useState({});

	// ─── Populate state ONCE from API ──────────────────────────────────────────
	// useRef ensures this runs only on first load, preventing RTK Query's
	// new object references on re-renders from overwriting user's typed data
	useEffect(() => {
		if (editCourseData && !initialized.current) {
			initialized.current = true;

			setCourseInfo({
				name: editCourseData.name ?? "",
				description: editCourseData.description ?? "",
				price: editCourseData.price ?? "",
				estimatedPrice: editCourseData.estimatedPrice ?? "",
				tags: editCourseData.tags ?? "",
				thumbnail: editCourseData.thumbnail?.url ?? "",
				level: editCourseData.level ?? "",
				categories: editCourseData.categories ?? "",
				demoUrl: editCourseData.demoUrl ?? "",
			});

			setBenifits(
				editCourseData.benifits?.map((b: any) => ({ ...b })) ?? [{ title: "" }]
			);

			setPrerequisites(
				editCourseData.prerequisites?.map((p: any) => ({ ...p })) ?? [
					{ title: "" },
				]
			);

			setCourseContentData(
				editCourseData.courseData?.map((c: any) => ({
					...c,
					links: c.links?.map((l: any) => ({ ...l })) ?? [
						{ title: "", url: "" },
					],
				})) ?? []
			);
		}
	}, [editCourseData]);

	// ─── Step 3 → 4: Build preview data ───────────────────────────────────────
	const handleSubmit = () => {
		setCourseData({
			name: courseInfo.name,
			description: courseInfo.description,
			price: courseInfo.price,
			estimatedPrice: courseInfo.estimatedPrice,
			tags: courseInfo.tags,
			thumbnail: courseInfo.thumbnail,
			level: courseInfo.level,
			demoUrl: courseInfo.demoUrl,
			benifits,
			prerequisites,
			courseContent: courseContentData,
		});
	};

	// ─── Final submit: always read fresh from state ────────────────────────────
	const handleCourseCreate = async () => {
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
			benifits: benifits.map((b) => ({ title: b.title })),
			prerequisites: prerequisites.map((p) => ({ title: p.title })),
			courseData: courseContentData.map((c: any) => ({
				videoUrl: c.videoUrl,
				title: c.title,
				description: c.description,
				videoSection: c.videoSection,
				videoLength: c.videoLength,
				links: c.links.map((l: any) => ({ title: l.title, url: l.url })),
				suggestion: c.suggestion ?? "",
			})),
		};

		await editCourse({ id: editCourseData?._id, data });
	};

	// ─── Render ────────────────────────────────────────────────────────────────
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
						isEdit={true}
					/>
				)}
			</div>
			<div className="w-[20%] mt-[100px] h-screen fixed z-[-1] top-16 right-0">
				<CourseOptions active={active} setActive={setActive} />
			</div>
		</div>
	);
};

export default EditCourse;
