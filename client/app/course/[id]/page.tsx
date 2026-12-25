"use client";
import React, { use } from "react";
import CourseDetailsPage from "../../components/Course/CourseDetailsPage";

type Props = {
  params: Promise<{ id: string }>;
};

const Page = ({ params }: Props) => {
  const { id } = use(params);

  return (
    <div>
      <CourseDetailsPage id={id} />
    </div>
  );
};

export default Page;
