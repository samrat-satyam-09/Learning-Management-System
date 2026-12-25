import React, { FC } from "react";
import { styles } from "../../../../app/styles/style";
import AddIcon from "@mui/icons-material/Add";
import RemoveIcon from "@mui/icons-material/Remove";
import ArrowBack from "@mui/icons-material/ArrowBack";
import ArrowForward from "@mui/icons-material/ArrowForward";
import toast from "react-hot-toast";

type Benefit = { title: string };

type Props = {
	benifits: Benefit[];
	setBenifits: (benifits: Benefit[]) => void;
	prerequisites: Benefit[];
	setPrerequisites: (prerequisites: Benefit[]) => void;
	active: number;
	setActive: (active: number) => void;
};

const CourseData: FC<Props> = ({
	benifits,
	setBenifits,
	prerequisites,
	setPrerequisites,
	active,
	setActive,
}) => {
	// ─── Benefits ──────────────────────────────────────────────────────────────
	const handleBenifitChange = (index: number, value: string) => {
		const updated = benifits.map((b, i) =>
			i === index ? { ...b, title: value } : b
		);
		setBenifits(updated);
	};

	const handleAddBenifit = () => setBenifits([...benifits, { title: "" }]);

	const handleRemoveBenifit = () => {
		if (benifits.length > 1) setBenifits(benifits.slice(0, -1));
	};

	// ─── Prerequisites ─────────────────────────────────────────────────────────
	const handlePrerequisiteChange = (index: number, value: string) => {
		const updated = prerequisites.map((p, i) =>
			i === index ? { ...p, title: value } : p
		);
		setPrerequisites(updated);
	};

	const handleAddPrerequisite = () =>
		setPrerequisites([...prerequisites, { title: "" }]);

	const handleRemovePrerequisite = () => {
		if (prerequisites.length > 1) setPrerequisites(prerequisites.slice(0, -1));
	};

	// ─── Navigation ────────────────────────────────────────────────────────────
	const handleNext = () => {
		const lastBenifit = benifits[benifits.length - 1]?.title;
		const lastPrerequisite = prerequisites[prerequisites.length - 1]?.title;

		if (!lastBenifit || !lastPrerequisite) {
			toast.error("Please fill all fields before proceeding!");
			return;
		}
		setActive(active + 1);
	};

	return (
		<div className="w-[80%] m-auto mt-24 mb-10 block">
			{/* Benefits */}
			<div>
				<label className={`${styles.label}`}>
					What are the benefits for students in this course?
				</label>
				{benifits.map((benifit, index) => (
					<input
						key={index}
						type="text"
						name="Benifit"
						required
						placeholder="You will be able to build full stack applications"
						value={benifit.title}
						onChange={(e) => handleBenifitChange(index, e.target.value)}
						className={`${styles.Input} my-2`}
					/>
				))}
				<div className="flex gap-3">
					<AddIcon
						onClick={handleAddBenifit}
						titleAccess="Add New"
						className="bg-green rounded-full duration-300 text-light hover:bg-opacity-70 cursor-pointer"
					/>
					{benifits.length > 1 && (
						<RemoveIcon
							onClick={handleRemoveBenifit}
							titleAccess="Remove Last"
							className="bg-Pink rounded-full duration-300 text-light hover:bg-opacity-70 cursor-pointer"
						/>
					)}
				</div>
			</div>

			{/* Prerequisites */}
			<div className="mt-10">
				<label className={`${styles.label}`}>
					What are the prerequisites for this course?
				</label>
				{prerequisites.map((prerequisite, index) => (
					<input
						key={index}
						type="text"
						name="Prerequisite"
						required
						placeholder="Basic knowledge of web development"
						value={prerequisite.title}
						onChange={(e) => handlePrerequisiteChange(index, e.target.value)}
						className={`${styles.Input} my-2`}
					/>
				))}
				<div className="flex gap-3">
					<AddIcon
						onClick={handleAddPrerequisite}
						titleAccess="Add New"
						className="bg-green rounded-full duration-300 text-light hover:bg-opacity-70 cursor-pointer"
					/>
					{prerequisites.length > 1 && (
						<RemoveIcon
							onClick={handleRemovePrerequisite}
							titleAccess="Remove Last"
							className="bg-Pink rounded-full duration-300 text-light hover:bg-opacity-70 cursor-pointer"
						/>
					)}
				</div>
			</div>

			{/* Navigation */}
			<div className="w-full flex items-center mt-8 justify-end gap-5">
				<button
					onClick={() => setActive(active - 1)}
					className={`${styles.Button} w-min`}
				>
					<ArrowBack />
					Previous
				</button>
				<button onClick={handleNext} className={`${styles.Button} w-min`}>
					Next
					<ArrowForward />
				</button>
			</div>
		</div>
	);
};

export default CourseData;
