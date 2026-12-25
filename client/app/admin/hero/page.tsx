"use client";
import AdminDashboard from "../../components/Admin/AdminDashboard";
import AdminSidebar from "../../components/Admin/sidebar/AdminSidebar";
import AdminProtected from "../../hooks/adminProtected";
import Heading from "../../utils/Heading";
import React from "react";
import EditHero from "../../components/Admin/Customization/EditHero";

type Props = {};

const Page = (props: Props) => {
  return (
    <div>
      <AdminProtected>
        <Heading
          title="GrowthUpSkills-Admin/HeroPages"
          description="GrowthUpSkills is a platform for students to grow their skills and improve their performance by helping from teachers"
          keywords="Programming, Web Development, Functional Programming, Software Development, Mobile Application Development Full-Stack Applications, MERN, Machine Learning, Artificial-Intelligence, Robotics"
        />

        <div className="flex min-h-screen flex-col 700px:flex-row">
          <div className="1500px:w-[20%] w-[20%]">
            <AdminSidebar />
          </div>

          <div className="1500px:w-[70%] w-[80%] 700px:w-full">
            <AdminDashboard />
            <EditHero />
          </div>
        </div>
      </AdminProtected>
    </div>
  );
};

export default Page;
