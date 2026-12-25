"use client";
import {
  useEditLayoutMutation,
  useGetHeroDataQuery,
} from "../../../../redux/features/layout/layoutApi";
import React, { FC, useEffect, useState } from "react";
import toast from "react-hot-toast";
import { styles } from "@/app/styles/style";
import { AiOutlineCamera } from "react-icons/ai";
import { useTheme } from "next-themes";

type Props = {};

const EditHero: FC<Props> = (props: Props) => {
  const [image, setImage] = useState("");
  const [title, setTitle] = useState("");
  const [subTitle, setSubTitle] = useState("");
  const { data, refetch } = useGetHeroDataQuery("Banner", {
    refetchOnMountOrArgChange: true,
  });
  const [editLayout, { isSuccess, error }] = useEditLayoutMutation();

  const [mounted, setMounted] = useState(false);
  const { theme, setTheme } = useTheme();

  useEffect(() => {
    setMounted(true);
    if (data) {
      setTitle(data?.layout?.banner.title);
      setSubTitle(data?.layout?.banner.subTitle);
      setImage(data?.layout?.banner?.image?.url);
    }
    if (isSuccess) {
      refetch();
      toast.success("Hero updated successfully!");
    }
    if (error) {
      if ("data" in error) {
        const errorData = error as any;
        toast.error(errorData?.data?.message);
      }
    }
  }, [data, isSuccess, error]);

  if (!mounted) {
    return null;
  }

  const handleUpdate = (e: any) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e: any) => {
        if (reader.readyState === 2) {
          setImage(e.target.result as string);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const handleEdit = async () => {
    await editLayout({
      type: "Banner",
      image,
      title,
      subTitle,
    });
  };

  return (
<>
  <div className="w-full grid grid-cols-2 mt-[100px] max-900px:grid-cols-1 relative">

    {/* ===== LEFT TEXT SECTION ===== */}
    <div
      className="
        flex flex-col items-start justify-start w-full 
        order-1 max-900px:order-2

        max-900px:items-center 
        max-900px:justify-center 
        max-900px:text-center
        max-900px:w-full
      "
    >

      {/* TITLE */}
      <textarea
        className="
          dark:text-light text-dark resize-none
          text-[30px] px-3 w-full
          1000px:text-[50px] 1500px:text-[70px]
          font-[600] font-Josefin 1000px:leading-[50px]
          outline-none bg-transparent block ml-2

          max-900px:ml-0 
          max-900px:w-[90%]
          max-900px:text-[26px]
          max-900px:leading-[32px]
          max-900px:mt-4 pt-2
        "
        placeholder='Improve Your Online Learning Experience Better Instantly'
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        rows={3}
      />

      {/* SUBTITLE */}
      <textarea
        rows={3}
        value={subTitle}
        onChange={(e) => setSubTitle(e.target.value)}
        placeholder='We have 40k+ Online courses & 500K+ Online registered student. Find your desired Courses from them.'
        className="
          dark:text-[#edfff4] text-[#000000ac]
          font-Josefin font-[600] text-[18px]
          1500px:!w-[55%] 1100px:!w-[74%]
          bg-transparent outline-none resize-none ml-5

          max-900px:ml-0
          max-900px:w-[90%]
          max-900px:mt-3
          max-900px:text-[16px]
        "
      />

      {/* SAVE BUTTON (unchanged) */}
      <div
        className={`
          ${styles.Button}
          !w-[100px] !min-h-[40px] !h-[40px]
          dark:text-light text-dark dark:opacity-60
          bg-pureGray dark:bg-slate-800/75
          ${
            data?.layout?.banner?.title !== title ||
            data?.layout?.banner?.subTitle !== subTitle ||
            data?.layout?.banner?.image?.url !== image
              ? "!cursor-pointer dark:!bg-green !bg-Pink"
              : "!cursor-not-allowed"
          }
          !rounded absolute bottom-0 right-2
        `}
        onClick={
          data?.layout?.banner?.title !== title ||
          data?.layout?.banner?.subTitle !== subTitle ||
          data?.layout?.banner?.image?.url !== image
            ? handleEdit
            : () => null
        }
      >
        Save
      </div>
    </div>

    {/* ===== RIGHT IMAGE SECTION ===== */}
<div
  className={`
    relative 
    flex items-center justify-center 
    rounded-full aspect-square mx-auto z-10
    order-2 max-900px:order-1

    max-1300px:w-[400px] max-1300px:h-[400px]
    max-1100px:w-[350px] max-1100px:h-[350px]
    max-800px:w-[500px]  max-800px:h-[500px]
    max-500px:w-[300px]  max-500px:h-[300px]

    max-900px:mt-4

    ${
      theme === "dark"
        ? "dark-hero_animation Banner2-shadow"
        : "hero_animation Banner1-shadow"
    }
  `}
>
  <label htmlFor="banner" className="cursor-pointer">
    <img
      src={image || undefined}
      alt="banner-img"
      className="object-contain w-[80%] h-[80%] z-20 mx-auto"
    />
  </label>

  <input
    type="file"
    id="banner"
    accept="image/*"
    onChange={handleUpdate}
    className="hidden"
  />

  {/* PERFECTLY BOTTOM-RIGHT INSIDE CIRCLE */}
  <label
    htmlFor="banner"
    className="
      absolute 
      bottom-16 right-20
      z-30 cursor-pointer
    "
  >
    <AiOutlineCamera className="dark:text-white text-black text-[22px] opacity-70" />
  </label>
</div>

  </div>
</>
  );
};

export default EditHero;
