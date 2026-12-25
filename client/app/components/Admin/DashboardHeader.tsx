"use client";
import Link from "next/link";
import React, { FC, useState, useEffect, useRef } from "react";
import { FaDesktop, FaExpand, FaCompress } from "react-icons/fa";
import NotificationsActive from "@mui/icons-material/NotificationsActive";
import DoneAll from "@mui/icons-material/DoneAll";

type Props = {};

const DashboardHeader: FC<Props> = (props: Props) => {
  const [open, setOpen] = useState(false);
  const [isFullScreen, setIsFullScreen] = useState(false);
  const notificationRef = useRef<HTMLDivElement>(null);

  // Fullscreen toggle
  const toggleFullScreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen();
      setIsFullScreen(true);
    } else {
      document.exitFullscreen();
      setIsFullScreen(false);
    }
  };

  // Sync state if user presses Escape key to exit fullscreen
  useEffect(() => {
    const handleFullScreenChange = () => {
      setIsFullScreen(!!document.fullscreenElement);
    };
    document.addEventListener("fullscreenchange", handleFullScreenChange);
    return () =>
      document.removeEventListener("fullscreenchange", handleFullScreenChange);
  }, []);

  // ── Close notification on click anywhere outside — global, not just header
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (
        notificationRef.current &&
        !notificationRef.current.contains(e.target as Node)
      ) {
        setOpen(false);
      }
    };

    if (open) {
      // Small delay so the toggle click doesn't immediately close it
      setTimeout(() => {
        document.addEventListener("mousedown", handleClickOutside);
      }, 0);
    }

    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [open]);

  return (
    <div className="w-full flex items-center justify-end p-6 fixed top-0 right-0 shadow-lg bg-[#E2E8F0] dark:bg-[#0F172A] z-50">
      {/* Fullscreen toggle — before FaDesktop */}
      <button
        onClick={toggleFullScreen}
        title={isFullScreen ? "Exit Full Screen" : "Full Screen"}
        className="mr-5 text-[26px] cursor-pointer hover:opacity-70 duration-200 focus:outline-none"
      >
        {isFullScreen ? (
          <FaCompress className="!Text-shadow" />
        ) : (
          <FaExpand className="!Text-shadow" />
        )}
      </button>

      {/* Frontend link */}
      <Link href={"/"} target="_blank" title="Frontend">
        <FaDesktop className="font-extrabold text-[30px] !Text-shadow hover:opacity-70 duration-200 focus:outline-none" />
      </Link>

      {/* Notification bell + dropdown */}
      <div ref={notificationRef} className="relative mx-5">
        <div
          className="cursor-pointer hover:opacity-70 duration-200 focus:outline-none"
          onClick={() => setOpen((prev) => !prev)}
        >
          <NotificationsActive className="!font-extrabold !text-[30px]" />
          <span className="absolute -top-2 -right-2 bg-pureGray/40 text-Pink dark:bg-slate-700 dark:text-light !Text-shadow rounded-full w-5 h-5 text-center justify-center text-[12px] flex items-center font-bold">
            3
          </span>
        </div>

        {open && (
          <div className="800px:w-[350px] w-[280px] dark:bg-[#0F142A] bg-[#c4e4f4] border dark:border-[#161432a0] border-[#cacaca40] shadow-xl absolute top-10 right-0 z-10 rounded">
            <h5 className="text-center text-[20px] font-Poppins text-dark dark:text-light">
              Notifications
            </h5>

            {[0, 1, 2].map((_, i) => (
              <div
                key={i}
                className="dark:bg-slate-700/30 bg-gray-400/30 font-Poppins border-b-2 dark:border-[#161432a0] border-gray-300 hover:dark:bg-slate-700/40 hover:bg-gray-400/40 cursor-default"
              >
                <div className="w-full flex items-center justify-between p-2 text-[16px]">
                  <p className="Text-shadow">New Question Received</p>
                  <p className="text-[12px] font-Poppins text-Pink hover:text-Pink/80 hover:font-semibold dark:text-green dark:hover:text-green/50 duration-200 cursor-pointer">
                    <DoneAll className="!text-sm" /> Mark as read
                  </p>
                </div>
                <p className="text-[12px] text-gray-600 dark:text-pureGray px-3 font-Poppins">
                  Lorem ipsum dolor sit amet consectetur, adipisicing elit. Quam
                  magnam libero, velit veniam asperiores.
                </p>
                <p className="text-[9px] font-semibold text-end py-1 text-gray-700 dark:text-Gray/80 px-3 font-Poppins">
                  3 days ago
                </p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default DashboardHeader;
