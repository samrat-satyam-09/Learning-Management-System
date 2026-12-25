import React, { FC, useEffect, useState } from "react";
import { styles } from "../../../../app/styles/style";
import ImageIcon from "@mui/icons-material/Image";
import ArrowForward from "@mui/icons-material/ArrowForward";
import { useGetHeroDataQuery } from "../../../../redux/features/layout/layoutApi";

type Props = {
	courseInfo: any;
	setCourseInfo: (courseInfo: any) => void;
	active: number;
	setActive: (active: number) => void;
};

const CourseInformation: FC<Props> = ({
	courseInfo,
	setCourseInfo,
	active,
	setActive,
}) => {
	const [draging, setDraging] = useState(false);

	const { data } = useGetHeroDataQuery("Categories", {});

	const [categories, setCategories] = useState([]);

	useEffect(() => {
		if (data) {
			setCategories(data.layout.categories);
		}
	}, [data]);

	const handleSubmit = (e: any) => {
		e.preventDefault();
		setActive(active + 1);
	};

	const handleFileChange = (e: any) => {
		e.preventDefault();
		const file = e.target.files?.[0];
		if (file) {
			const reader = new FileReader();
			reader.onload = (e: any) => {
				if (reader.readyState === 2) {
					setCourseInfo({ ...courseInfo, thumbnail: reader.result });
				}
			};
			reader.readAsDataURL(file);
		}
	};

	const handleDragStart = (e: any) => {
		e.preventDefault();
		setDraging(true);
	};

	const handleDragEnd = (e: any) => {
		e.preventDefault();
		setDraging(false);
	};

	const handleDrop = (e: any) => {
		e.preventDefault();
		setDraging(false);
		const file = e.dataTransfer.files?.[0];

		if (file) {
			const reader = new FileReader();
			reader.onload = () => {
				setCourseInfo({ ...courseInfo, thumbnail: reader.result });
			};
			reader.readAsDataURL(file);
		}
	};

	return (
		<div className="w-[80%] m-auto mt-24">
			<form className={`${styles.label}`} onSubmit={handleSubmit}>
				<div>
					<label htmlFor="">Course Name</label>
					<input
						type="text"
						name="name"
						id="name"
						required
						placeholder="Enter Course Name"
						value={courseInfo.name}
						onChange={(e: any) =>
							setCourseInfo({ ...courseInfo, name: e.target.value })
						}
						className={`${styles.Input}`}
					/>
				</div>
				<br />
				<div>
					<label htmlFor="" className={`${styles.label}`}>
						Course Description
					</label>
					<textarea
						name=""
						id=""
						cols={30}
						rows={8}
						className={`${styles.Input} h-min px-3 py-[6px] resize-none`}
						placeholder="write a description what's in your mind..."
						value={courseInfo.description}
						onChange={(e: any) =>
							setCourseInfo({ ...courseInfo, description: e.target.value })
						}
					/>
				</div>
				<br />
				<div className="w-full flex justify-between">
					<div className="w-[40%]">
						<label htmlFor="" className={`${styles.label}`}>
							Course Price
						</label>
						<input
							type="number"
							name=""
							id="price"
							required
							placeholder="00"
							value={courseInfo.price}
							onChange={(e: any) =>
								setCourseInfo({ ...courseInfo, price: e.target.value })
							}
							className={`${styles.Input}`}
						/>
					</div>
					<div className="w-[45%]">
						<label htmlFor="" className={`${styles.label}`}>
							Estimated Price (Optional)
						</label>
						<input
							type="number"
							name=""
							id="estimatedPrice"
							required
							placeholder="00"
							value={courseInfo.estimatedPrice}
							onChange={(e: any) =>
								setCourseInfo({ ...courseInfo, estimatedPrice: e.target.value })
							}
							className={`${styles.Input}`}
						/>
					</div>
				</div>
				<br />
				<br />
				<div className="w-full flex justify-between">
					<div className="w-[45%]">
						<label htmlFor="" className={`${styles.label}`}>
							Course Tags
						</label>
						<input
							type="text"
							name=""
							id="tags"
							required
							placeholder="React.js, Next.js, Socket io, Node.js etc."
							value={courseInfo.tags}
							onChange={(e: any) =>
								setCourseInfo({ ...courseInfo, tags: e.target.value })
							}
							className={`${styles.Input}`}
						/>
					</div>
					<div className="w-[50%]">
						<label htmlFor="" className={`${styles.label}`}>
							Course Categories
						</label>
						<select
							title="Select Category"
							name=""
							id=""
							className={`${styles.Input}`}
							value={courseInfo.categories}
							onChange={(e: any) =>
								setCourseInfo({ ...courseInfo, categories: e.target.value })
							}
						>
							<option className="dark:bg-slate-800 bg-gray-300" value="">
								Select Category
							</option>
							{categories &&
								categories.map((item: any) => (
									<option value={item.title} key={item._id}>
										{item.title}
									</option>
								))}
						</select>
					</div>
				</div>

				<br />
				<br />
				<div className="w-full flex justify-between">
					<div className="w-[45%]">
						<label htmlFor="" className={`${styles.label}`}>
							Course Level
						</label>
						<input
							type="text"
							name=""
							id="level"
							required
							placeholder="Biginner/Advanced/Expert ?"
							value={courseInfo.level}
							onChange={(e: any) =>
								setCourseInfo({ ...courseInfo, level: e.target.value })
							}
							className={`${styles.Input}`}
						/>
					</div>
					<div className="w-[50%]">
						<label htmlFor="" className={`${styles.label}`}>
							Demo URL
						</label>
						<input
							type="text"
							name=""
							id="demoUrl"
							required
							placeholder="https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4"
							value={courseInfo.demoUrl}
							onChange={(e: any) =>
								setCourseInfo({ ...courseInfo, demoUrl: e.target.value })
							}
							className={`${styles.Input}`}
						/>
					</div>
				</div>
				<br />
				<br />
				<div
					title={
						courseInfo.thumbnail ? "Choose another one" : "Choose an image"
					}
					className="w-full"
				>
					<input
						type="file"
						id="file"
						accept="image/*"
						hidden
						className="hidden"
						onChange={handleFileChange}
					/>
					<label
						htmlFor="file"
						className={`w-full cursor-pointer min-h-[20vh] dark:border-[#161432a0] border-[#cacaca40] shadow-md rounded-md p-3 border flex item-center justify-center ${
							draging ? "bg-slate-300 dark:bg-slate-700/50" : "bg-transparent"
						}`}
						onDragOver={handleDragStart}
						onDragLeave={handleDragEnd}
						onDrop={handleDrop}
					>
						{courseInfo.thumbnail ? (
							<img
								src={courseInfo.thumbnail}
								alt="thumbnail"
								className="max-h-full w-full object-cover"
							/>
						) : (
							<span className="flex justify-center items-center text-[12px] font-Poppins">
								<ImageIcon className="opacity-75" /> &nbsp;Drag and drop your
								thumbnail or Click to browse
							</span>
						)}
					</label>
				</div>
				<br />
				<br />
				<div className="w-full flex items-center justify-end">
					<button className={`${styles.Button} w-min`}>
						Next
						<ArrowForward />
					</button>
				</div>
				<br />
				<br />
			</form>
		</div>
	);
};

export default CourseInformation;
