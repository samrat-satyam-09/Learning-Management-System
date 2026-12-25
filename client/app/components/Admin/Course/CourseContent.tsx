import React, { FC, useState } from "react";
import DeleteIcon from "@mui/icons-material/Delete";
import ArrowDropDown from "@mui/icons-material/ArrowDropDown";
import { styles } from "../../../../app/styles/style";
import ModeEdit from "@mui/icons-material/ModeEdit";
import AddLink from "@mui/icons-material/AddLink";
import AddIcon from "@mui/icons-material/Add";
import toast from "react-hot-toast";
import AddCircleIcon from "@mui/icons-material/AddCircle";
import ArrowBack from "@mui/icons-material/ArrowBack";
import ArrowForward from "@mui/icons-material/ArrowForward";

type Link = { title: string; url: string };

type ContentItem = {
	videoUrl: string;
	title: string;
	description: string;
	videoSection: string;
	videoLength: string;
	links: Link[];
	suggestion: string;
};

type Props = {
	active: number;
	setActive: (active: number) => void;
	courseContentData: ContentItem[];
	setCourseContentData: (data: ContentItem[]) => void;
	handleSubmit: () => void;
};

const CourseContent: FC<Props> = ({
	active,
	setActive,
	courseContentData,
	setCourseContentData,
	handleSubmit: handleCourseSubmit,
}) => {
	const [isCollapsed, setIsCollapsed] = useState<boolean[]>(
		Array(courseContentData.length).fill(false)
	);
	const [activeSection, setActiveSection] = useState(1);

	// ─── Helpers: immutable update ─────────────────────────────────────────────
	const updateItem = (index: number, fields: Partial<ContentItem>) => {
		const updated = courseContentData.map((item, i) =>
			i === index ? { ...item, ...fields } : item
		);
		setCourseContentData(updated);
	};

	const updateLink = (
		index: number,
		linkIndex: number,
		fields: Partial<Link>
	) => {
		const updated = courseContentData.map((item, i) => {
			if (i !== index) return item;
			const updatedLinks = item.links.map((link, li) =>
				li === linkIndex ? { ...link, ...fields } : link
			);
			return { ...item, links: updatedLinks };
		});
		setCourseContentData(updated);
	};

	// ─── Collapse ──────────────────────────────────────────────────────────────
	const handleCollapseToggle = (index: number) => {
		const updated = [...isCollapsed];
		updated[index] = !updated[index];
		setIsCollapsed(updated);
	};

	// ─── Links ─────────────────────────────────────────────────────────────────
	const handleAddLink = (index: number) => {
		const updated = courseContentData.map((item, i) => {
			if (i !== index) return item;
			return { ...item, links: [...item.links, { title: "", url: "" }] };
		});
		setCourseContentData(updated);
	};

	const handleRemoveLink = (index: number, linkIndex: number) => {
		const updated = courseContentData.map((item, i) => {
			if (i !== index) return item;
			return {
				...item,
				links: item.links.filter((_, li) => li !== linkIndex),
			};
		});
		setCourseContentData(updated);
	};

	// ─── Add / Delete content item ─────────────────────────────────────────────
	const isItemComplete = (item: ContentItem) =>
		item.title !== "" &&
		item.description !== "" &&
		item.videoUrl !== "" &&
		item.links[0]?.title !== "" &&
		item.links[0]?.url !== "";

	const newContentHandler = (item: ContentItem) => {
		if (!isItemComplete(item)) {
			toast.error("Please fill all fields before adding new content!");
			return;
		}
		const lastSection =
			courseContentData[courseContentData.length - 1]?.videoSection ?? "";
		const newItem: ContentItem = {
			videoUrl: "",
			title: "",
			description: "",
			videoSection: lastSection,
			videoLength: "",
			links: [{ title: "", url: "" }],
			suggestion: "",
		};
		setCourseContentData([...courseContentData, newItem]);
		setIsCollapsed([...isCollapsed, false]);
	};

	const handleDeleteContent = (index: number) => {
		if (index === 0) return;
		const updated = courseContentData.filter((_, i) => i !== index);
		const updatedCollapsed = isCollapsed.filter((_, i) => i !== index);
		setCourseContentData(updated);
		setIsCollapsed(updatedCollapsed);
	};

	// ─── Add new section ───────────────────────────────────────────────────────
	const addNewSection = () => {
		const last = courseContentData[courseContentData.length - 1];
		if (!isItemComplete(last)) {
			toast.error("Please complete the current section first!");
			return;
		}
		const newItem: ContentItem = {
			videoUrl: "",
			title: "",
			description: "",
			videoSection: `Untitled Section ${activeSection}`,
			videoLength: "",
			links: [{ title: "", url: "" }],
			suggestion: "",
		};
		setActiveSection(activeSection + 1);
		setCourseContentData([...courseContentData, newItem]);
		setIsCollapsed([...isCollapsed, false]);
	};

	// ─── Navigation ────────────────────────────────────────────────────────────
	const handleOptions = () => {
		const last = courseContentData[courseContentData.length - 1];
		if (!isItemComplete(last)) {
			toast.error("Section can't be empty!");
			return;
		}
		setActive(active + 1);
		handleCourseSubmit();
	};

	return (
		<div className="w-[80%] m-auto mt-24 mb-10 p-3">
			<form onSubmit={(e) => e.preventDefault()}>
				{courseContentData.map((item, index) => {
					const showSectionInput =
						index === 0 ||
						item.videoSection !== courseContentData[index - 1].videoSection;

					return (
						<div key={index}>
							<div
								className={`w-full bg-slate-200 shadow-lg dark:bg-slate-900/70 rounded-md p-4 ${
									showSectionInput ? "mt-10" : "mb-0"
								}`}
							>
								{/* Section header */}
								{showSectionInput && (
									<div className="flex w-full items-center">
										<input
											type="text"
											placeholder="Section Name"
											value={item.videoSection}
											onChange={(e) =>
												updateItem(index, { videoSection: e.target.value })
											}
											className={`text-[20px] ${
												item.videoSection === "Untitled Section"
													? "w-[170px]"
													: "w-min"
											} font-Poppins cursor-pointer dark:text-light text-dark bg-transparent outline-none`}
										/>
										<ModeEdit className="cursor-pointer !text-[20px]" />
									</div>
								)}

								{/* Collapse bar */}
								<div className="flex w-full items-center justify-between my-0">
									{isCollapsed[index] ? (
										<p className="font-Poppins dark:text-light text-dark">
											{item.title ? `${index + 1}. ${item.title}` : "____"}
										</p>
									) : (
										<div />
									)}
									<div className="flex items-center justify-center">
										<DeleteIcon
											titleAccess={index === 0 ? "" : "Delete Content"}
											className={`dark:text-light !text-[18px] mr-2 text-dark ${
												index > 0
													? "cursor-pointer opacity-80 hover:opacity-100 !duration-300 hover:!text-red-700"
													: "opacity-0"
											}`}
											onClick={() => handleDeleteContent(index)}
										/>
										<ArrowDropDown
											titleAccess={isCollapsed[index] ? "Expand" : "Collapse"}
											style={{
												transform: isCollapsed[index]
													? "rotate(180deg)"
													: "rotate(0deg)",
											}}
											fontSize="large"
											className="dark:text-light text-dark !duration-300 cursor-pointer"
											onClick={() => handleCollapseToggle(index)}
										/>
									</div>
								</div>

								{/* Content fields */}
								{!isCollapsed[index] && (
									<>
										<div className="mt-3 mb-10">
											<label className={`${styles.label}`}>Video Title</label>
											<input
												type="text"
												placeholder="Project plan"
												value={item.title}
												onChange={(e) =>
													updateItem(index, { title: e.target.value })
												}
												className={`${styles.Input}`}
											/>
										</div>
										<div className="mb-10">
											<label className={`${styles.label}`}>Video URL</label>
											<input
												type="text"
												placeholder="Content video URL"
												value={item.videoUrl}
												onChange={(e) =>
													updateItem(index, { videoUrl: e.target.value })
												}
												className={`${styles.Input}`}
											/>
										</div>
										<div className="mb-10">
											<label className={`${styles.label}`}>
												Video Duration (in minutes)
											</label>
											<input
												type="number"
												placeholder="Ex: 20"
												value={item.videoLength}
												onChange={(e) =>
													updateItem(index, { videoLength: e.target.value })
												}
												className={`${styles.Input}`}
											/>
										</div>
										<div className="mb-5">
											<label className={`${styles.label}`}>
												Video Description
											</label>
											<textarea
												rows={8}
												placeholder="Add description"
												value={item.description}
												onChange={(e) =>
													updateItem(index, { description: e.target.value })
												}
												className={`${styles.Input} h-min px-3 py-[6px] resize-none`}
											/>
										</div>
										<br />

										{/* Links */}
										{item.links.map((link, linkIndex) => (
											<div key={linkIndex} className="mb-10 block">
												<div className="w-full flex items-center justify-between">
													<label className={`${styles.label}`}>
														Link {linkIndex + 1}
													</label>
													<DeleteIcon
														titleAccess={linkIndex === 0 ? "" : "Delete Link"}
														className={`${
															linkIndex === 0
																? "opacity-0 pointer-events-none"
																: "cursor-pointer opacity-80 hover:opacity-100 !duration-300 hover:!text-red-700"
														} !text-[18px]`}
														onClick={() =>
															linkIndex > 0 &&
															handleRemoveLink(index, linkIndex)
														}
													/>
												</div>
												<input
													type="text"
													placeholder="Source code (Link title)"
													value={link.title}
													onChange={(e) =>
														updateLink(index, linkIndex, {
															title: e.target.value,
														})
													}
													className={`${styles.Input}`}
												/>
												<br />
												<br />
												<input
													type="text"
													placeholder="Source code URL"
													value={link.url}
													onChange={(e) =>
														updateLink(index, linkIndex, { url: e.target.value })
													}
													className={`${styles.Input}`}
												/>
											</div>
										))}
										<br />

										<div className="inline-block mb-3">
											<p
												onClick={() => handleAddLink(index)}
												className="flex items-center !text-[18px] cursor-pointer font-Poppins opacity-70 hover:opacity-100 duration-200"
											>
												<AddLink className="mr-2" />
												Add Link
											</p>
										</div>
									</>
								)}
								<br />
								<br />

								{/* Add new content in same section */}
								{index === courseContentData.length - 1 && (
									<p
										onClick={() => newContentHandler(item)}
										className="flex items-center !text-[18px] cursor-pointer font-Poppins opacity-70 hover:opacity-100 duration-200 w-max"
									>
										<AddIcon className="mr-2" /> Add New Content
									</p>
								)}
							</div>
						</div>
					);
				})}

				<br />

				{/* Add new section */}
				<div
					onClick={addNewSection}
					className="flex items-center !text-[18px] cursor-pointer font-Poppins opacity-70 hover:opacity-100 duration-200 w-max"
				>
					<AddCircleIcon className="mr-2 text-Pink dark:text-green rounded-full" />
					Add New Section
				</div>
			</form>

			<br />

			{/* Navigation */}
			<div className="w-full flex items-center mt-3 justify-end gap-5">
				<button
					onClick={() => setActive(active - 1)}
					className={`${styles.Button} w-min`}
				>
					<ArrowBack />
					Previous
				</button>
				<button onClick={handleOptions} className={`${styles.Button} w-min`}>
					Next
					<ArrowForward />
				</button>
			</div>
		</div>
	);
};

export default CourseContent;
