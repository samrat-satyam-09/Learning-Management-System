"use client";

import React, { FC, useState } from "react";
import Heading from "./utils/Heading";
import Header from "./components/Header";
import Hero from "./components/Route/Hero";
import Courses from "./components/Route/Courses";
import Reviews from "./components/Route/Reviews";
import FAQ from "./components/FAQ/FAQ";
import Footer from "./components/Footer";

interface Props {}

const Page: FC<Props> = ({}) => {
  const [open, setOpen] = useState(false);
  const [activeItem, setActiveItem] = useState(0);
  const [route, setRoute] = useState("Login");

  return (
    <div>
      <Heading
        title="GrowthUpSkills"
        description="GrowthUpSkills is a platform for students to grow their skills and improve their performance by helping from teachers"
        keywords="Programming, Web Development, Functional Programming, Software Development, Mobile Application Development Full-Stack Applications, MERN, Machine Learning, Artificial-Intelligence, Robotics"
      />
      <Header
        open={open}
        setOpen={setOpen}
        activeItem={activeItem}
        setRoute={setRoute}
        route={route}
      />
      {/* Your page content goes here */}
      <main className="pt-[80px]">
        <Hero />
        <Courses />
        <Reviews />
        <FAQ />
        <Footer />
      </main>
    </div>
  );
};

export default Page;
