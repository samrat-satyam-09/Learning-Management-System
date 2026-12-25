import Ratings from "@/app/utils/Ratings";
import Image from "next/image";
import React from "react";

type Props = {
  item: any;
};

const ReviewCard = (props: Props) => {
  return (
    <div className="w-full h-full p-5 rounded-md 600px:rounded-xl 1000px:rounded-xl border border-[#00000018] dark:border-[#ffffff1d] dark:bg-slate-500/20 backdrop-blur-lg shadow-md hover:shadow-xl transition-all duration-300">
      {/* Header */}
      <div className="flex items-start gap-4">
        <Image
          src={props.item.avatar}
          alt={props.item.name}
          width={50}
          height={50}
          className="w-[50px] h-[50px] rounded-full object-cover border-2 border-gray-300 dark:border-gray-600"
        />

        <div className="flex flex-col flex-1">
          <div className="flex items-center justify-between flex-wrap gap-2">
            <div>
              <h5 className="text-[18px] font-semibold text-dark dark:text-light">
                {props.item.name}
              </h5>

              <p className="text-[14px] text-gray-600 dark:text-gray-400">
                {props.item.profession}
              </p>
            </div>

            <Ratings rating={4.5} />
          </div>
        </div>
      </div>

      {/* Comment */}
      <p className="mt-4 text-[15px] leading-relaxed text-gray-700 dark:text-gray-300 font-Poppins">
        {props.item.comment}
      </p>
    </div>
  );
};

export default ReviewCard;
