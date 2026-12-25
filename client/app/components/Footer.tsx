"use client";
import React from "react";
import Link from "next/link";
import {
  FaFacebook,
  FaTwitter,
  FaInstagram,
  FaLinkedin,
  FaGithub,
} from "react-icons/fa";
import Image from "next/image";
import FooterLogo from "../../public/assets/GrowthUpSkills.svg";

type Props = {};

const Footer = (props: Props) => {
  return (
    <footer className="bg-[#cfe7f4d8] dark:bg-[#0D172D] text-gray-700 dark:text-gray-300 mt-20">
      <div className="w-[92%] 800px:w-[85%] 1300px:w-[80%] m-auto py-14">
        {/* GRID */}
        <div className="grid grid-cols-1 600px:grid-cols-2 1000px:grid-cols-4 gap-10">
          {/* BRAND */}
          <div>
            <Link
              href="/"
              onClick={() =>
                window.scrollTo({
                  top: 0,
                  behavior: "smooth",
                })
              }
              className="inline-block mb-4"
            >
              <div className="relative w-[160px] 600px:w-[160px] 900px:w-[180px] 1200px:w-[190px] h-[45px]">
                <Image
                  src={FooterLogo}
                  alt="GrowthUpSkills Logo"
                  fill
                  className="object-contain hover:scale-[1.01] transition duration-300"
                />
              </div>
            </Link>

            <p className="text-sm leading-relaxed text-gray-600 dark:text-gray-400">
              GrowthUpSkills helps students learn modern technologies, build
              real-world projects, and grow their careers with industry experts.
            </p>

            {/* SOCIAL */}
            <div className="flex gap-4 mt-5 text-lg">
              <FaFacebook className="cursor-pointer hover:text-blue-500 transition" />
              <FaTwitter className="cursor-pointer hover:text-sky-400 transition" />
              <FaInstagram className="cursor-pointer hover:text-pink-500 transition" />
              <FaLinkedin className="cursor-pointer hover:text-blue-400 transition" />
              <FaGithub className="cursor-pointer hover:text-gray-900 dark:hover:text-white transition" />
            </div>
          </div>

          {/* QUICK LINKS */}
          <div>
            <h3 className="font-semibold mb-4 text-gray-900 dark:text-white">
              Quick Links
            </h3>

            <ul className="space-y-3 text-sm">
              <li>
                <Link
                  href="/"
                  className="hover:text-black dark:hover:text-white transition"
                >
                  Home
                </Link>
              </li>

              <li>
                <Link
                  href="/courses"
                  className="hover:text-black dark:hover:text-white transition"
                >
                  Courses
                </Link>
              </li>

              <li>
                <Link
                  href="/about"
                  className="hover:text-black dark:hover:text-white transition"
                >
                  About Us
                </Link>
              </li>

              <li>
                <Link
                  href="/faq"
                  className="hover:text-black dark:hover:text-white transition"
                >
                  FAQ
                </Link>
              </li>
            </ul>
          </div>

          {/* POPULAR COURSES */}
          <div>
            <h3 className="font-semibold mb-4 text-gray-900 dark:text-white">
              Popular Courses
            </h3>

            <ul className="space-y-3 text-sm text-gray-600 dark:text-gray-400">
              <li>Web Development</li>
              <li>React & Next.js</li>
              <li>Full Stack Development</li>
              <li>Machine Learning</li>
              <li>Mobile App Development</li>
            </ul>
          </div>

          {/* CONTACT */}
          <div>
            <h3 className="font-semibold mb-4 text-gray-900 dark:text-white">
              Contact
            </h3>

            <ul className="space-y-3 text-sm text-gray-600 dark:text-gray-400">
              <li>Email: support@growthupskills.com</li>
              <li>Phone: +91 98765 43210</li>
              <li>India</li>
            </ul>
          </div>
        </div>
      </div>

      {/* BOTTOM BAR */}
      <div className="border-t border-gray-300 dark:border-gray-700">
        <div className="w-[92%] 800px:w-[85%] 1300px:w-[80%] m-auto py-5 flex flex-col 800px:flex-row justify-between items-center gap-4 text-sm">
          <p className="text-gray-600 dark:text-gray-400">
            © {new Date().getFullYear()} GrowthUpSkills. All rights reserved.
          </p>

          <div className="flex gap-6">
            <Link
              href="/privacy"
              className="hover:text-black dark:hover:text-white transition"
            >
              Privacy Policy
            </Link>

            <Link
              href="/terms"
              className="hover:text-black dark:hover:text-white transition"
            >
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
