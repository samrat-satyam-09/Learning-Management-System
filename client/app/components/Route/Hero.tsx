"use client";

import Image from "next/image";
import React, { FC, useEffect, useState } from "react";
import BannerImg from "../../../public/assets/banner-img.png";
import { useTheme } from "next-themes";
import { FaSearch } from "react-icons/fa";
import { useGetHeroDataQuery } from "@/redux/features/layout/layoutApi";
import { TypeAnimation } from "react-type-animation";

type Props = {};

const Hero: FC<Props> = () => {
  const { data } = useGetHeroDataQuery("Banner");
  const { data: categoryData } = useGetHeroDataQuery("Categories");

  const [mounted, setMounted] = useState(false);
  const { theme } = useTheme();

  const title =
    data?.layout?.banner?.title ||
    "Improve Your Online Learning Experince With Better Intencity";
  const subTitle =
    data?.layout?.banner?.subTitle ||
    "Explore 20+ premium courses trusted by 4k+ learners worldwide. Your next big skill upgrade starts right here.";

  const categories = Array.isArray(categoryData?.layout?.categories)
    ? categoryData.layout.categories.map((item: any) => item.title)
    : [
        // "Programming",
        // "Development",
        // "Artificial Intelligence",
        // "UI/UX",
        // "Marketing",
      ];

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  // SAFE FALLBACK FOR IMAGE (fixes empty src, preload error, missing src error)
  const bannerUrl =
    data?.layout?.banner?.image?.url &&
    data?.layout?.banner?.image?.url.trim() !== ""
      ? data.layout.banner.image.url
      : BannerImg; // fallback to local static asset

  return (
    <>
      <div className="w-full min-h-[calc(100vh-80px)] grid grid-cols-1 1000px:grid-cols-2 items-center px-6 1000px:px-12">
        {/* LEFT CONTENT */}
        <div className="order-2 1000px:order-1 flex flex-col items-center 1000px:items-start text-center 1000px:text-left">
          {/* TITLE */}
          <h2 className="dark:text-light font-bold text-black text-[2rem] 600px:text-[2.5rem] 1000px:text-[3rem] leading-tight">
            {title}
          </h2>

          {/* ANIMATED CATEGORY */}
          <div
            className={`
          mt-3
          ${theme === "light" ? "text-greadient-light" : "text-greadient"}
          text-[1.6rem] 600px:text-[2rem]
          font-semibold
          leading-snug
          h-[4.5rem]
          overflow-hidden
        `}
          >
            {categories.length > 0 && (
              <TypeAnimation
                sequence={categories.flatMap((cat) => [cat, 2000])}
                speed={50}
                repeat={Infinity}
              />
            )}
          </div>

          {/* SUBTITLE */}
          <p className="font-Poppins text-[15px] 600px:text-[16px] dark:text-Gray text-slate-700 mt-4 max-w-[550px]">
            {subTitle}
          </p>

          {/* SEARCH */}
          <div className="w-full mt-8 flex justify-center 1000px:justify-start">
            <div
              className="
          relative w-[90%] max-w-xl
          flex items-center
          bg-white/70 dark:bg-white/10
          backdrop-blur-xl
          border border-gray-300 dark:border-gray-700
          rounded-full
          shadow-lg
          transition-all duration-300
          focus-within:shadow-2xl
          focus-within:border-pink-500 overflow-hidden
        "
            >
              <input
                type="search"
                placeholder="Search Courses..."
                className="
              w-full
              px-6 pr-[100px] py-3
              bg-transparent
              text-[16px] 600px:text-[18px]
              font-Josefin
              outline-none
              placeholder:text-gray-400
              dark:placeholder:text-gray-500
              text-black dark:text-white
            "
              />

              <button
                className="
              absolute right-0 top-0
              flex items-center justify-center
              bg-Insta hover:bg-pink-600
              dark:bg-green-500 dark:hover:bg-green-600
              text-white
              w-24 h-[50px] md:h-[51px]
              rounded-full
              transition-all duration-300
              shadow-md hover:shadow-lg
            "
              >
                <FaSearch size={20} />
              </button>
            </div>
          </div>
        </div>

        {/* RIGHT IMAGE */}
        <div className="order-1 1000px:order-2 flex justify-center 1000px:justify-end mb-10 700px:mb-0 1000px:mb-0">
          <div
            className={`
          relative rounded-full flex items-center justify-center overflow-hidden
          w-[260px] h-[260px]
          500px:w-[320px] 500px:h-[320px]
          700px:w-[360px] 700px:h-[360px]
          900px:w-[420px] 900px:h-[420px]
          1200px:w-[480px] 1200px:h-[480px]

          ${
            theme === "dark"
              ? "dark-hero_animation Banner2-shadow"
              : "hero_animation Banner1-shadow"
          }
        `}
          >
            <Image
              priority
              src={bannerUrl}
              alt="banner-img"
              fill
              sizes="(max-width: 800px) 70vw, 500px"
              className="object-contain p-6"
            />
          </div>
        </div>
      </div>
    </>
  );
};

export default Hero;
