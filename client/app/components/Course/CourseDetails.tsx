import Ratings from "@/app/utils/Ratings";
import React, { useState } from "react";
import { useSelector } from "react-redux";
import DoneAllIcon from "@mui/icons-material/DoneAll";
import CoursePlayer from "@/app/utils/CoursePlayer";
import Link from "next/link";
import { styles } from "@/app/styles/style";
import AdjustIcon from "@mui/icons-material/Adjust";
import CourseContentList from "./CourseContentList";
import { format } from "timeago.js";
import CloseIcon from "@mui/icons-material/Close";
import CreditCardIcon from "@mui/icons-material/CreditCard";
import { Elements } from "@stripe/react-stripe-js";
import CheckoutForm from "../Payments/CheckoutForm";

type Props = {
  data: any;
  activeVideo?: number;
  setActiveVideo?: any;
  isDemo?: boolean;
  stripePromise?: any;
  clientSecret?: string;
  handleOrder?: () => void;
};

const CourseDetails = ({ data, stripePromise, clientSecret, handleOrder }: Props) => {
  const { user } = useSelector((state: any) => state.auth);
  const [open, setOpen] = useState(false);

  const discountPercentage =
    ((data?.estimatedPrice - data.price) / data?.estimatedPrice) * 100;
  const discountPercentagePrice = discountPercentage.toFixed(0);

  const isPurchased =
    user && user?.courses?.find(
      (item: any) => item.courseId === data._id
    );

  const handleOrderClick = (e: any) => {
    handleOrder?.();
    setOpen(true);
  };

  return (
    <div>
      <div className="w-[100%] 800px:w-[90%] m-auto 800px:py-5">
        <div className="w-full flex flex-col-reverse 800px:flex-row">
          <div className="w-full 800px:w-[65%] px-3 800px:px-0 800px:pr-5">
            <h1 className="800px:text-[25px] text-[20px] font-Poppins font-[600] text-dark dark:text-light !Text-shadow">
              {data?.name}
            </h1>
            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <Ratings rating={data.ratings} />
                <h5 className="text-dark dark:text-light">
                  {data.reviews?.length} Reviews
                </h5>
              </div>
              <h5 className="text-dark dark:text-light pr-10">
                {data.purchased} Students
              </h5>
            </div>
            <br />
            <div className="block 800px:hidden">
              <h1 className="text-[22px] font-Poppins font-[600] text-dark dark:text-light">
                Included in this course?
              </h1>
              <p className="pb-1 text-gray-800 dark:text-gray-400 Text-shadow">
                <AdjustIcon className="!w-[15px]" /> Production-ready source
                code & best practices
              </p>
              <p className="pb-1 text-gray-800 dark:text-gray-400 Text-shadow">
                <AdjustIcon className="!w-[15px]" /> Lifetime access with future
                content updates
              </p>
              <p className="pb-1 text-gray-800 dark:text-gray-400 Text-shadow">
                <AdjustIcon className="!w-[15px]" /> Verified certificate to
                showcase your skills
              </p>
              <p className="pb-1 text-gray-800 dark:text-gray-400 Text-shadow">
                <AdjustIcon className="!w-[15px]" /> Priority support from
                expert instructors
              </p>
            </div>
            <br />
            <h1 className="text-[20px] font-Poppins font-[600] text-black dark:text-white">
              What you'll learn in this course?
            </h1>
            <div>
              {data.benifits?.map((item: any, index: number) => (
                <div key={index} className="w-full flex 800px:items-center py-2">
                  <div className="w-[15px] mr-1">
                    <DoneAllIcon className="text-Pink dark:text-green" />
                  </div>
                  <p className="pl-2 text-dark dark:text-light">{item.title}</p>
                </div>
              ))}
              <br />
              <br />
              <h1 className="text-[20px] font-Poppins font-[600] text-black dark:text-white">
                What are the prerequisites for this course?
              </h1>
              {data.prerequisites?.map((item: any, index: number) => (
                <div key={index} className="w-full flex 800px:items-center py-2">
                  <div className="w-[15px] mr-1">
                    <DoneAllIcon className="text-Pink dark:text-green" />
                  </div>
                  <p className="pl-2 text-dark dark:text-light">{item.title}</p>
                </div>
              ))}
              <br />
              <br />
              <h1 className="text-[22px] font-Poppins font-[600] text-dark dark:text-light">
                Course Overview
              </h1>
              <CourseContentList isDemo={true} data={data?.courseData} />
            </div>
            <br />
            <br />
            <div className="w-full">
              <h1 className="text-[22px] font-Poppins font-[600] text-dark dark:text-light">
                Course Details
              </h1>
              <p className="text-[18px] mt-[20px] whitespace-pre-line w-full overflow-hidden text-black dark:text-white">
                {data.description}
              </p>
            </div>
            <br />
            <br />
            <div className="w-full">
              <div className="800px:flex items-center">
                <Ratings rating={data?.ratings} />
                <div className="mb-2 800px:mb-[unset]">
                  <h5>
                    {Number.isInteger(data?.ratings)
                      ? data?.ratings.toFixed(1)
                      : data?.ratings.toFixed(2)}{" "}
                    Course Ratings • {data?.reviews?.length} Reviews
                  </h5>
                </div>
                <br />
                {(data?.reviews && [...data?.reviews]?.reverse()).map(
                  (item: any, index: number) => (
                    <div key={index} className="w-full pb-4">
                      <div className="flex">
                        <div className="w-[50px] h-[50px]">
                          <div className="w-[50px] h-[50px] bg-slate-700 rounded-[50px] flex items-center justify-center cursor-pointer">
                            <h1>{item?.user?.name?.slice(0, 2)}</h1>
                          </div>
                        </div>
                        <div className="hidden 800px:block pl-2">
                          <div className="flex items-center">
                            <h5 className="text-[18px] pr-2 text-black dark:text-white">
                              {item?.user?.name}
                            </h5>
                            <Ratings rating={item.rating} />
                          </div>
                          <p className="text-black dark:text-white">
                            {item.comment}
                          </p>
                          <small className="text-gray-300 dark:text-gray-600">
                            {format(item.createdAt)} ago
                          </small>
                        </div>
                        <div className="pl-2 flex 800px:hidden items-center">
                          <h5 className="text-[18px] pr-2 text-black dark:text-white">
                            {item?.user?.name}
                          </h5>
                          <Ratings rating={item.rating} />
                        </div>
                      </div>
                    </div>
                  ),
                )}
              </div>
            </div>
          </div>

          {/* RIGHT SIDEBAR */}
          <div className="w-full 800px:w-[35%] relative">
            <div className="sticky top-0 right-0 left-0 z-50 w-full">
              <div className="flex justify-center 800px:block">
                <div className="w-full">
                  <CoursePlayer videoUrl={data?.demoUrl} title={data?.title} />
                </div>
              </div>
              <div className="flex items-center px-3 800px:px-0">
                <h1 className="mt-5 text-[22px] text-dark dark:text-light font-[600]">
                  {data?.price === 0 ? "Free" : "Total: $" + data?.price}
                </h1>
                <h5 className="pl-3 text-[20px] mt-5 line-through text-red-500 font-[600]">
                  {"$" + data.estimatedPrice}
                </h5>
                <h5 className="pl-3 text-[20px] mt-5 opacity-80 text-green">
                  {discountPercentagePrice}% off
                </h5>
              </div>
              <div className="flex items-center px-3 800px:px-0">
                {isPurchased ? (
                  <Link
                    className={`${styles.Button} !w-[180px] my-3 font-Poppins cursor-pointer !bg-green`}
                    href={`/course-access/${data._id}`}
                  >
                    Enter Course
                  </Link>
                ) : (
                  <button
                    onClick={handleOrderClick}
                    className={`${styles.Button} !w-[160px] 800px:!w-[180px] h-auto my-3 font-Poppins cursor-pointer !text-base !bg-Pink`}
                  >
                    Buy Now {"$" + data.price}
                  </button>
                )}
              </div>
              <br />
              <div className="hidden 800px:block">
                <h1 className="text-[22px] font-Poppins font-[600] text-dark dark:text-light">
                  Included in this course?
                </h1>
                <p className="pb-1 text-gray-800 dark:text-gray-400 Text-shadow">
                  <AdjustIcon className="!w-[15px]" /> Production-ready source
                  code & best practices
                </p>
                <p className="pb-1 text-gray-800 dark:text-gray-400 Text-shadow">
                  <AdjustIcon className="!w-[15px]" /> Lifetime access with
                  future content updates
                </p>
                <p className="pb-1 text-gray-800 dark:text-gray-400 Text-shadow">
                  <AdjustIcon className="!w-[15px]" /> Verified certificate to
                  showcase your skills
                </p>
                <p className="pb-1 text-gray-800 dark:text-gray-400 Text-shadow">
                  <AdjustIcon className="!w-[15px]" /> Priority support from
                  expert instructors
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ── Payment Modal ── */}
      {open && (
        <div
          className="w-full bg-[#00000080] dark:bg-[#00000090] fixed top-[80px] left-0 bottom-0 z-50 flex items-center justify-center backdrop-blur-sm"
          onClick={(e) => e.target === e.currentTarget && setOpen(false)}
        >
          <div className="relative w-[90%] max-w-[500px] bg-white dark:bg-[#111827] rounded-t-2xl shadow-2xl overflow-hidden max-h-full flex flex-col">

            {/* Top accent bar */}
            <div className="h-1 w-full bg-gradient-to-r from-[#6366f1] via-[#a855f7] to-[#ec4899] shrink-0" />

            {/* Header */}
            <div className="flex items-center justify-between px-6 pt-5 pb-4 border-b border-gray-100 dark:border-gray-700/50 shrink-0">
              <div className="flex items-center gap-2">
                <CreditCardIcon className="text-[#6366f1] !text-[22px]" />
                <h2 className="text-[17px] font-semibold font-Poppins text-gray-900 dark:text-white">
                  Complete Purchase
                </h2>
              </div>
              <button
                onClick={() => setOpen(false)}
                className="p-1 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors duration-200"
              >
                <CloseIcon className="!text-[20px] text-gray-500 dark:text-gray-400" />
              </button>
            </div>

            {/* Course Summary */}
            <div className="px-6 py-4 bg-gray-50 dark:bg-[#1a2235] border-b border-gray-100 dark:border-gray-700/50 shrink-0">
              <div className="flex items-center justify-between">
                <div className="flex-1 min-w-0 pr-4">
                  <p className="text-xs text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-1">
                    Enrolling in
                  </p>
                  <h3 className="text-[15px] font-medium font-Poppins text-gray-900 dark:text-white truncate">
                    {data?.name}
                  </h3>
                </div>
                <div className="text-right shrink-0">
                  <p className="text-[22px] font-bold text-gray-900 dark:text-white font-Poppins">
                    ${data?.price}
                  </p>
                  {data?.estimatedPrice && (
                    <p className="text-xs text-gray-400 line-through">
                      ${data?.estimatedPrice}
                    </p>
                  )}
                </div>
              </div>
            </div>

            {/* Scrollable CheckoutForm area */}
            <div className="overflow-y-auto flex-1 scrollbar-thin scrollbar-thumb-gray-300 dark:scrollbar-thumb-gray-600 scrollbar-track-transparent">
              {stripePromise && clientSecret ? (
                <Elements stripe={stripePromise} options={{ clientSecret }}>
                  <CheckoutForm setOpen={setOpen} data={data} />
                </Elements>
              ) : (
                <div className="flex items-center justify-center py-10">
                  <span
                    className="w-6 h-6 rounded-full border-2 border-gray-200 border-t-[#6366f1] inline-block"
                    style={{ animation: "spin 0.7s linear infinite" }}
                  />
                  <style>{`@keyframes spin { to { transform: rotate(360deg) } }`}</style>
                </div>
              )}
            </div>

          </div>
        </div>
      )}
    </div>
  );
};

export default CourseDetails;
