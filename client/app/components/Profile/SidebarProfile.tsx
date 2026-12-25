import Image from "next/image";
import React, { FC } from "react";
import UserImg from "../../../public/user.png";
import PasswordIcon from "@mui/icons-material/Password";
import CardMembershipIcon from "@mui/icons-material/CardMembership";
import AdminPanelSettings from "@mui/icons-material/AdminPanelSettings";
import LogoutIcon from "@mui/icons-material/Logout";
import Link from "next/link";
import CircleIcon from "@mui/icons-material/Circle";

type Props = {
  user: any;
  active: number;
  avatar: string | null;
  setActive: (active: number) => void;
  LogoutHandler: any;
};

const SidebarProfile: FC<Props> = ({
  user,
  active,
  avatar,
  setActive,
  LogoutHandler,
}) => {
  return (
    <div className="w-full">
      {/* First Div */}
      <div
        className={`relative w-full flex items-center px-3 py-4 cursor-pointer pt-7 hover:bg-gray-400/80 hover:dark:bg-slate-700/60 duration-200 ${
          active === 1 ? "bg-slate-300 dark:bg-slate-800/60" : "bg-transparent"
        } rounded-t-md border-b border-[#ffffff1d]`}
        onClick={() => setActive(1)}
      >
        <Image
          priority
          alt="user-profile-image"
          width={20}
          height={20}
          className="w-[20px] h-[20px] 800px:w-[40px] 800px:h-[40px] rounded-full border-2 border-gray-400/50 dark:border-slate-700 p-[2px] 800px:ml-6 cursor-pointer object-cover"
          src={user?.avatar || avatar ? user?.avatar.url || avatar : UserImg}
        />
        <h5 className="pl-4 800px:block hidden font-Poppins Text-shadow">
          My Account
        </h5>
        {user.role === "admin" && (
          <span className="absolute right-2 top-1 font-Poppins text-[10px] bg-pureGray/50 text-Pink dark:text-green font-bold dark:bg-slate-700/50 p-[2px] px-2 rounded-md">
            <CircleIcon
              fontSize="inherit"
              className="!visible max-800px:!hidden"
            />{" "}
            Admin
          </span>
        )}
        {user.role === "user" && (
          <span className="absolute right-2 top-1 font-Poppins text-[10px] bg-pureGray/50 text-Pink dark:text-green font-bold dark:bg-slate-700/50 p-[2px] px-2 rounded-md">
            <CircleIcon
              fontSize="inherit"
              className="!visible max-800px:!hidden"
            />{" "}
            User
          </span>
        )}
      </div>
      {/* Admin Page Second Div */}
      {user.role === "admin" && (
        <Link
          href={"/admin"}
          className={`w-full flex items-center px-3 py-4 cursor-pointer hover:bg-gray-400/80 hover:dark:bg-slate-700/60 duration-200 ${
            active === 10
              ? "bg-slate-300 hover:bg-gray-400 dark:bg-slate-800/60"
              : "bg-transparent"
          }  border-b border-[#ffffff1d]`}
        >
          <AdminPanelSettings className="800px:ml-6" />
          <h5 className="pl-4 800px:block hidden font-Poppins Text-shadow">
            Admin Dashboard
          </h5>
        </Link>
      )}
      {/* Second Div */}
      <div
        className={`w-full flex items-center px-3 py-4 cursor-pointer hover:bg-gray-400/80 hover:dark:bg-slate-700/60 duration-200 ${
          active === 2
            ? "bg-slate-300 hover:bg-gray-400 dark:bg-slate-800/60"
            : "bg-transparent"
        }  border-b border-[#ffffff1d]`}
        onClick={() => setActive(2)}
      >
        <PasswordIcon className="800px:ml-6" />
        <h5 className="pl-4 800px:block hidden font-Poppins Text-shadow">
          Change Password
        </h5>
      </div>
      {/* Third Div */}
      <div
        className={`w-full flex items-center px-3 py-4 cursor-pointer hover:bg-gray-400/80 hover:dark:bg-slate-700/60 duration-200 ${
          active === 3
            ? "bg-slate-300 hover:bg-gray-400 dark:bg-slate-800/60"
            : "bg-transparent"
        }  border-b border-[#ffffff1d]`}
        onClick={() => setActive(3)}
      >
        <CardMembershipIcon className="800px:ml-6" />
        <h5 className="pl-4 800px:block hidden font-Poppins Text-shadow">
          Enrolled Courses
        </h5>
      </div>
      {/* Fourth Div */}
      <div
        className={`w-full flex items-center px-3 py-4 cursor-pointer hover:bg-gray-400/80 hover:dark:bg-slate-700/60 duration-200 ${
          active === 4
            ? "bg-slate-300 hover:bg-gray-400 dark:bg-slate-800/60"
            : "bg-transparent"
        }  border-b border-[#ffffff1d]`}
        onClick={() => LogoutHandler()}
      >
        <LogoutIcon className="800px:ml-6" />
        <h5 className="pl-4 800px:block hidden font-Poppins Text-shadow">
          Logout
        </h5>
      </div>
    </div>
  );
};

export default SidebarProfile;
