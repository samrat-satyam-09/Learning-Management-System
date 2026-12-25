"use client";
import React, { FC } from "react";
import CoursePlayer from "../../../utils/CoursePlayer";
import { styles } from "../../../../app/styles/style";
import Ratings from "../../../utils/Ratings";
import CheckCircle from "@mui/icons-material/CheckCircle";
import ArrowBack from "@mui/icons-material/ArrowBack";

type Props = {
	active: number;
	setActive: (active: number) => void;
	courseData: any;
	handleCourseCreate: any;
	isEdit?: boolean;
};

const CoursePreview: FC<Props> = ({
	active,
	setActive,
	courseData,
	handleCourseCreate,
	isEdit,
}) => {
	const discountPercentage =
		((courseData?.estimatedPrice - courseData?.price) /
			courseData?.estimatedPrice) *
		100;
	const discountPercentagePrice = discountPercentage.toFixed(0);

	const prevButton = () => {
		setActive(active - 1);
	};

	const createCourse = () => {
		handleCourseCreate();
	};

	return (
		<div className="w-[90%] m-auto py-5 mb-5">
			<div className="w-full relative">
				<div className="w-full mt-10">
					<CoursePlayer
						videoUrl={courseData?.demoUrl}
						title={courseData?.title}
					/>
				</div>
				<div className="flex items-center pt-8">
					<h1 className="Text-shadow line-clamp-2 font-Poppins text-[22px] max-[700px]:mr-3 800px:text-[25px]">
						{courseData?.name}
					</h1>
				</div>
				<div className="flex items-center max-[700px]:flex-col max-[700px]:items-start justify-between">
					<div className="flex items-center gap-6">
						<h2 className="font-Poppins font-semibold max-[700px]:text-[20px] text-[22px]">
							{courseData?.price === 0 ? "Free" : courseData?.price + "$"}
						</h2>
						<h5 className=" text-[20px] max-[700px]:text-[18px] line-through opacity-80">
							{courseData?.estimatedPrice}$
						</h5>
						<h4 className=" text-[20px] opacity-95 max-[700px]:text-[18px]">
							{discountPercentagePrice}% off
						</h4>
					</div>
					<button
						className={`${styles.Button} !w-max h-full font-Poppins cursor-not-allowed font-normal my-3 mr-10 max-[700px]:text-[13px] text-[16px]`}
					>
						Buy Now {courseData?.price}$
					</button>
				</div>

				<div className="flex items-center">
					<input
						type="text"
						name=""
						id=""
						placeholder="Discount code..."
						className={`${styles.Input}  !mt-0 !w-[60%] 1200px:!w-[40%] !rounded-r-none`}
					/>
					<button
						className={`${styles.Button} !w-[80px] 700px:!w-[110px] font-Poppins text-[16px] !rounded-l-none min-h-[40px] h-[40px] my-5 font-normal `}
					>
						Apply
					</button>
				</div>
				<ul className=" list-disc pl-4">
					<li className="pb-1">Source code included</li>
					<li className="pb-1">Lifetime Access</li>
					<li className="pb-1">Course completion certificate</li>
					<li className="pb-1">Directly ask question from your instructor</li>
					<li className="pb-3 800px:pb-1">Premimum support</li>
				</ul>
			</div>
			<div className="w-full pr-5 800px:pr-10">
				<div className="flex items-center max-[600px]:flex-col max-[600px]:items-start justify-between py-3">
					<div className="flex items-center">
						<Ratings rating={0} />
						<h5>0 Reviews</h5>
					</div>
					<h5 className="mt-2 pl-3">0 Students</h5>
				</div>
				<h2 className="text-[25px] pr-5 mt-4 font-Poppins font-semibold">
					What you will learn from this course?
				</h2>
			</div>
			{courseData?.benifits?.map((item: any, index: number) => (
				<div className="w-full flex 800px:items-center py-2" key={index}>
					<div className="w-[15px] mr-1">
						<CheckCircle className="!text-[20px] dark:text-green text-Pink" />
					</div>
					<p className="pl-2 line-clamp-1 ">{item.title}</p>
				</div>
			))}
			<br />
			<br />
			{/* Course Prerequisites */}
			<h2 className="text-[25px] pr-5 font-Poppins font-semibold">
				What are the Prerequisites for starting this course?
			</h2>
			{courseData?.prerequisites?.map((item: any, index: number) => (
				<div className="w-full flex 800px:items-center py-2" key={index}>
					<div className="w-[15px] mr-1">✔</div>
					<p className="pl-2 line-clamp-1 ">{item.title}</p>
				</div>
			))}
			{/* Course description */}
			<div className="mt-5 pr-5">
				<label
					htmlFor=""
					className={`${styles.label} text-[22px] Text-shadow font-semibold`}
				>
					Course Details:
				</label>
				<p className="text-[16px] font-Poppins opacity-90 whitespace-pre-line cursor-default w-full overflow-hidden">
					{courseData?.description}
				</p>
			</div>
			<br />
			<br />
			<div className="w-full flex items-center mt-3 justify-end gap-5">
				<button
					onClick={() => prevButton()}
					className={`${styles.Button} w-min`}
				>
					<ArrowBack />
					Previous
				</button>
				<button
					onClick={() => createCourse()}
					className={`${styles.Button} w-min`}
				>
					{isEdit ? "Update" : "Create"}
				</button>
			</div>
		</div>
	);
};

export default CoursePreview;
