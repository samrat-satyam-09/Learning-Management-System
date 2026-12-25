import Image from "next/image";
import Link from "next/link";
import React, { FC } from "react";
import ImageUnavailable from "../../../public/assets/no-image-available.png";
import Ratings from "@/app/utils/Ratings";
import SegmentIcon from "@mui/icons-material/Segment";

type Props = {
  item: any;
  isProfile?: boolean;
};

const CourseCard: FC<Props> = ({ item, isProfile }) => {
  return (
    <Link
      href={!isProfile ? `/course/${item._id}` : `/course-access/${item._id}`}
    >
      <div
        className="group w-full min-h-[35vh] dark:bg-slate-500 dark:bg-opacity-20 backdrop-blur
  border dark:border-[#ffffff1d] border-[#00000015] rounded-lg p-3
  shadow-[0_4px_14px_rgba(0,0,0,0.08)] 
  outline outline-1 outline-[#00000010] dark:outline-[#ffffff14]
  transition-all duration-300 ease-in-out
  hover:shadow-[0_12px_28px_rgba(0,0,0,0.15)]
  hover:-translate-y-1 hover:scale-[1.02]"
      >
        <div className="overflow-hidden rounded">
          <Image
            src={item?.thumbnail?.url || ImageUnavailable}
            alt="course thumbnail"
            width={500}
            height={300}
            sizes="(max-width: 768px) 100vw, 500px"
            className="w-full rounded object-contain transition-transform duration-500 group-hover:scale-105"
          />
        </div>

        <br />

        <h1 className="font-Poppins line-clamp-3 text-[16px] leading-[25px] text-dark dark:text-light transition-colors duration-200 group-hover:text-blue-500">
          {item?.name}
        </h1>

        <div className="w-full flex items-center justify-between pt-2">
          <Ratings rating={item?.ratings} />
          <h5
            className={`text-dark dark:text-Gray ${isProfile && "hidden 800px:inline"}`}
          >
            {item?.purchased} Students
          </h5>
        </div>

        <div className="w-full flex items-center justify-between pt-3">
          <div className="flex">
            <h3 className="font-semibold text-green-600">
              {item?.price === 0 ? "Free" : "$" + item?.price}
            </h3>

            <h5 className="pl-2 text-[15px] font-medium mt-[3px] line-through opacity-80 text-red-500">
              ${item?.estimatedPrice}
            </h5>
          </div>

          <div className="flex items-center mt-[10px] pb-3">
            <SegmentIcon />
            <h5 className="pl-2 text-dark dark:text-light">
              {item?.courseData?.length} Lectures
            </h5>
          </div>
        </div>
      </div>
    </Link>
  );
};

export default CourseCard;
