"use client";
import Image from "next/image";
import Link from "next/link";
import React, { FC, useEffect, useRef, useState } from "react";
import Logo from "../../public/assets/GrowthUpSkills.svg";
import NavItems from "../components/NavItems";
import { ThemeSwitcher } from "../utils/ThemeSwitcher";
import {
  BsLayoutSidebarInset,
  BsLayoutSidebarInsetReverse,
} from "react-icons/bs";
import UserImg from "../../public/user.png";
import CustomModal from "../utils/CustomModal";
import Login from "../components/Auth/Login";
import SignUp from "../components/Auth/SignUp";
import Verification from "../components/Auth/Verification";
import { useSelector } from "react-redux";
import { useSession } from "next-auth/react";
import { useSocialAuthMutation } from "@/redux/features/auth/authApi";
import toast from "react-hot-toast";

type Props = {
  open: boolean;
  setOpen: (open: boolean) => void;
  activeItem: number;
  route: string;
  setRoute: (route: string) => void;
};

const Header: FC<Props> = ({ activeItem, setOpen, route, setRoute, open }) => {
  const [active, setActive] = useState(false);

  const [showHeader, setShowHeader] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);

  const [openSidebar, setSetOpenSidebar] = useState(false);
  const { user } = useSelector((state: any) => state.auth);
  const { data } = useSession();
  const [socialAuth, { isSuccess, error }] = useSocialAuthMutation();

  // Run only once per OAuth login
  const didSocialAuth = useRef(false);

  useEffect(() => {
    // SOCIAL AUTH MUST RUN ONLY ONCE PER LOGIN
    if (!didSocialAuth.current) {
      if (!user && data?.user) {
        didSocialAuth.current = true;

        socialAuth({
          email: data.user.email,
          name: data.user.name,
          avatar: data.user.image,
        });
      }
    }
  }, [data, user]);

  useEffect(() => {
    if (isSuccess && didSocialAuth.current) {
      toast.success("Login Successfully!");
    }

    if (error && didSocialAuth.current) {
      if ("data" in error) {
        const errorData = error as any;
        toast.error(errorData.data.message);
      }
    }
  }, [isSuccess, error]);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      // show / hide header (smooth scroll behaviour)
      if (currentScrollY > lastScrollY && currentScrollY > 80) {
        setShowHeader(false);
      } else {
        setShowHeader(true);
      }

      // glass effect start after 5px scroll
      if (currentScrollY >= 5) {
        setActive(true);
      } else {
        setActive(false);
      }

      setLastScrollY(currentScrollY);
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, [lastScrollY]);

  const handleClose = (e: any) => {
    if (e.target.id === "screen") {
      {
        setSetOpenSidebar(false);
      }
    }
  };

  return (
    <>
      <div className="w-full relative hidden 800px:block">
        <div
          className={`fixed top-0 left-0 w-full h-[80px] z-[80] border-b 
transition-all duration-500 ease-in-out
${showHeader ? "translate-y-0" : "-translate-y-full"}
${
  active
    ? "dark:bg-slate-900/60 bg-[#BBDFF1]/60 border-b dark:border-[#161432a0] border-[#cacaca40] backdrop-blur-lg backdrop-saturate-150 shadow-lg transition-all duration-500"
    : "dark:bg-slate-900 bg-[#BBDFF1] dark:bg-gradient-to-b dark:from-slate-900 dark:to-black/80 bg-gradient-to-b from-[#bbdff122] to-slate-100 shadow-sm fixed top-0 left-0 w-full h-[80px] z-[80] border-b dark:border-[#161432a0] border-[#cacaca40]"
}
`}
        >
          <div className="w-[95%] 800px:w-[92%] m-auto h-full">
            <div className="w-full h-[80px] flex items-center justify-between p-3">
              <div>
                <Link href={"/"} passHref>
                  <Image
                    priority
                    src={Logo}
                    alt="logo"
                    className="w-[7rem] 800px:w-[11rem] object-cover"
                  />
                </Link>
              </div>
              <div className="flex items-center">
                <NavItems activeItem={activeItem} isMobile={false} />
                <ThemeSwitcher />

                {user ? (
                  <Link href="/profile">
                    <div
                      className="h-[30px] w-[30px] rounded-full border-2 dark:border-slate-800 ml-5 bg-pureGray/40 border-pureGray/20 dark:bg-slate-800 cursor-pointer overflow-hidden flex items-center justify-center"
                      title="Go to profile"
                    >
                      <Image
                        priority
                        src={user?.avatar?.url || UserImg}
                        alt="user"
                        width={30}
                        height={30}
                        className="rounded-full object-cover"
                      />
                    </div>
                  </Link>
                ) : (
                  <button
                    onClick={() => setOpen(true)}
                    title="Click to Login"
                    className="text-[16px] Text-shadow font-semibold bg-pureGray/40 hover:bg-pureGray/60 duration-200 dark:bg-slate-900 dark:hover:bg-slate-800 p-4 py-2 rounded-[8px] ml-5"
                  >
                    Login
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
        {route === "Login" && (
          <>
            {open && (
              <CustomModal
                open={open}
                setOpen={setOpen}
                setRoute={setRoute}
                activeItem={activeItem}
                component={Login}
              />
            )}
          </>
        )}

        {route === "Sign-up" && (
          <>
            {open && (
              <CustomModal
                open={open}
                setOpen={setOpen}
                setRoute={setRoute}
                activeItem={activeItem}
                component={SignUp}
              />
            )}
          </>
        )}
        {/* For Verification */}
        {route === "Verification" && (
          <>
            {open && (
              <CustomModal
                open={open}
                setOpen={setOpen}
                setRoute={setRoute}
                activeItem={activeItem}
                component={Verification}
              />
            )}
          </>
        )}
      </div>
      {/* Here Mobile Screen header Code*/}
      <div className="w-full relative block 800px:hidden">
        <div
          className={`dark:bg-slate-900 bg-light dark:bg-gradient-to-b dark:from-slate-900 dark:to-black/80 bg-gradient-to-b from-light to-slate-200 shadow-sm fixed left-0 w-full h-[80px] z-[99] border-b dark:border-[#161432a0] border-[#cacaca40]  transition-transform duration-500"}`}
        >
          <div className="w-[95%] 800px:w-[92%] m-auto py-2 h-full">
            <div className="w-full h-[80px] flex items-center justify-between p-3">
              <div>
                <Link href={"/"} passHref>
                  <Image
                    priority
                    src={Logo}
                    alt="logo"
                    className="w-[10rem] 800px:w-[15rem] object-cover"
                  />
                </Link>
              </div>
              <div className="flex items-center">
                <ThemeSwitcher />

                <div className="800px:hidden">
                  {openSidebar ? (
                    <BsLayoutSidebarInset
                      size={25}
                      onClick={() => setSetOpenSidebar(!openSidebar)}
                      className="cursor-pointer dark:text-light text-dark dark:fill-light fill-dark"
                    />
                  ) : (
                    <BsLayoutSidebarInsetReverse
                      size={25}
                      onClick={() => setSetOpenSidebar(!openSidebar)}
                      className="cursor-pointer dark:text-light text-dark dark:fill-light fill-dark"
                    />
                  )}
                </div>
              </div>
            </div>
            {/* Here Mobile sidebar Code*/}
            {openSidebar && (
              <div
                id="screen"
                onClick={handleClose}
                className={`800px:hidden fixed w-full h-screen top-20 left-0 z-[99] dark:bg-[unset] bg-[#00000024] transform transition-transform duration-700 ease-in-out ${
                  openSidebar ? "translate-x-0" : "translate-x-full"
                }`}
              >
                <div className="w-[60%] fixed z-[99999999] h-screen bg-light dark:bg-gradient-to-b dark:from-slate-900 dark:to-black bg-gradient-to-b from-light to-slate-200 shadow-sm duration-300 border-l border-slate-100 dark:border-[#161432a0] top-0 right-0 flex flex-col items-center !overflow-y-auto">
                  <NavItems activeItem={activeItem} isMobile={true} />

                  {user ? (
                    <div className="block 800px:hidden h-[30px] w-[30px] rounded-full border-2 dark:border-slate-800 bg-pureGray/40 border-pureGray/20 dark:bg-slate-800 cursor-pointer">
                      <Link href={"/profile"}>
                        <Image
                          priority
                          src={user.avatar ? user.avatar.url : UserImg}
                          alt="user"
                          width={30}
                          height={30}
                          title="Go to profile"
                          className="rounded-full"
                        />
                      </Link>
                    </div>
                  ) : (
                    <button
                      onClick={() => setOpen(true)}
                      title="Click to Login"
                      className="block 800px:hidden text-[16px] Text-shadow font-semibold bg-pureGray/40 hover:bg-pureGray/60 duration-200 dark:bg-slate-900 dark:hover:bg-slate-800 p-4 py-2 rounded-[8px]"
                    >
                      Login
                    </button>
                  )}
                  <br />
                  <br />
                  <p className="dark:Text-shadow dark:text-light text-pureGray font-semibold">
                    <span className="text-Pink">&copy; 2025</span>{" "}
                    GrowthUpSkills, Pvt.
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
};

export default Header;
