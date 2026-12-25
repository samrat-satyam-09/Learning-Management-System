import React, { FC } from "react";
import CheckCircle from "@mui/icons-material/CheckCircle";

type Props = {
	active: number;
	setActive: (value: number) => void;
};

const CourseOptions: FC<Props> = ({ active, setActive }) => {
	const options = [
		"Course Information",
		"Course Data (B/P)",
		"Course Content",
		"Course Preview",
	];

	return (
		<div>
			{options.map((option: any, index: number) => (
				<div key={index} className={`w-full flex py-5`}>
					<div
						className={`w-[20px] h-[20px] shadow-sm rounded-full flex items-center justify-center ${
							active + 1 > index
								? " dark:bg-light dark:text-green bg-light text-Pink"
								: "bg-slate-800 text-light/50 dark:bg-light/50 dark:text-slate-800/80"
						} relative`}
					>
						<CheckCircle className="!text-[24px]" />
                  {
                     index !== options.length -1 && (
                        <div className={`absolute h-[47.3px] w-1 ${
                           active + 1 > index ? "bg-Pink dark:bg-green " : "bg-slate-400 dark:bg-slate-700/50"
                        } top-[19px]`}>

                        </div>
                     )
                  }
					</div>
               <h5 className={`800px:block hidden pl-3 -mt-1 ${active === index ? "text-dark dark:text-light !Text-shadow" : "text-dark dark:text-light !Text-shadow"} text-[20px]`}>{option}</h5>
				</div>
			))}
		</div>
	);
};

export default CourseOptions;
