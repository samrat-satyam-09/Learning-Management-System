"use client";
import React, { FC, useState } from "react";
import SidebarProfile from "./SidebarProfile";
import { useLogOutMutation } from "../../../redux/features/auth/authApi";
import { signOut } from "next-auth/react";
import AccountInfo from "./AccountInfo";
import ChangePassword from "./ChangePassword";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";

type Props = {
  user: any;
};

const Profile: FC<Props> = ({ user }) => {
  const [scroll, setScroll] = useState(false);
  const [avatar, setAvatar] = useState(null);
  const [active, setActive] = useState(1);

  const [logOut] = useLogOutMutation();
  const router = useRouter();

  const LogoutHandler = async () => {
    try {
      await signOut({ redirect: false });

      await logOut().unwrap();

      toast.success("Logged out successfully!");

      router.push("/");
    } catch (error) {
      console.error("Logout Error:", error);
    }
  };

  if (typeof window !== "undefined") {
    window.addEventListener("scroll", () => {
      if (window.scrollY > 80) {
        setScroll(true);
      } else {
        setScroll(false);
      }
    });
  }

  return (
    <div className="w-[100%] 800px:w-[85%] flex mx-auto">
      <div
        className={`w-[60px] min-w-[60px] 800px:min-w-[260px] 800px:w-[260px] 1200px:w-[310px] 1200px:min-w-[310px] h-screen mt-[80px] bg-slate-200 dark:bg-slate-900 bg-opacity-90 border border-[#ffffff1d] rounded-md dark:shadow-md Box-Shadow sticky ${
          scroll ? "top-[85px]" : "top-[30px]"
        } 800px:left-[30px] left-0`}
      >
        <SidebarProfile
          user={user}
          active={active}
          avatar={avatar}
          setActive={setActive}
          LogoutHandler={LogoutHandler}
        />
      </div>
      {active === 1 && (
        <div className="w-full h-full bg-transparent mt-[85px] 800px:mt[80px]">
          <AccountInfo avatar={avatar} user={user} />
        </div>
      )}
      {active === 2 && (
        <div className="w-full h-full bg-transparent mt-[85px] 800px:mt[80px]">
          <ChangePassword />
        </div>
      )}
    </div>
  );
};
export default Profile;
