"use client";
import { FC, JSX, useEffect, useState } from "react";
import { ProSidebar, Menu, MenuItem } from "react-pro-sidebar";
import { Box, IconButton, Typography } from "@mui/material";
import "react-pro-sidebar/dist/css/styles.css";
import {
  HomeIcon,
  ArrowForwardIosIcon,
  ArrowBackIosIcon,
  PeopleIcon,
  ReceiptIcon,
  BarChartIcon,
  MapIcon,
  GroupsIcon,
  OndemandVideoIcon,
  VideoCallIcon,
  WebIcon,
  QuizIcon,
  ManageHistoryIcon,
  SettingsIcon,
  ExitToAppIcon,
  CategoryIcon,
} from "./icon";
import avatarDefault from "../../../../public/user.png";
import { useSelector } from "react-redux";
import Link from "next/link";
import Image from "next/image";
import { useTheme } from "next-themes";
import Logo from "../../../../public/assets/GrowthUpSkills.svg";
import { ThemeSwitcher } from "@/app/utils/ThemeSwitcher";
import { signOut } from "next-auth/react";
import { useLogOutMutation } from "../../../../redux/features/auth/authApi";
import { redirect, useRouter } from "next/navigation";
import { usePathname } from "next/navigation";
import toast from "react-hot-toast";

interface itemProps {
  title: string;
  to: string;
  icon: JSX.Element;
  selected: string;
  setSelected: any;
}

const Item: FC<itemProps> = ({ title, to, icon, selected, setSelected }) => {
  const router = useRouter();
  const pathname = usePathname(); // Get current route

  return (
    <MenuItem
      active={pathname === to}
      onClick={() => router.push(to)}
      icon={icon}
    >
      <Typography className="!text-[16px] !font-Poppins">{title}</Typography>
      <Link href={to} />
    </MenuItem>
  );
};

const Sidebar = () => {
  const { user } = useSelector((state: any) => state.auth);
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [selected, setSelected] = useState("Dashboard");
  const [mounted, setMounted] = useState(false);
  const { theme, setTheme } = useTheme();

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

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return null;
  }

  return (
    <Box
      sx={{
        "& .pro-sidebar-inner": {
          background: `${
            theme === "dark" ? "#0F172A !important" : "#E2E8F0 !important"
          }`,
        },
        "& .pro-icon-wrapper": {
          backgroundColor: "transparent !important",
        },
        "& .pro-inner-item:hover": {
          // color: "#fc3c44 !important",
          color: `${
            theme === "dark" ? "green !important" : "#fc3c44 !important"
          }`,
        },
        "& .pro-menu-item.active": {
          color: `${
            theme === "dark" ? "#009000 !important" : "#fc2c44 !important"
          }`,
          bgcolor: `${theme === "dark" ? "#182234" : "#CBD5E1"}`,
          fontWeight: "bold !important",
        },
        "& .pro-inner-item": {
          padding: "5px 35px 5px 20px !important",
        },
        "& .pro-menu-item": {
          color: `${theme !== "dark" && "#000"}`,
        },
      }}
      className="bg-slate-200 dark:bg-slate-900 bg-opacity-90"
    >
      <ProSidebar
        collapsed={isCollapsed}
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          height: "100vh",
          width: isCollapsed ? "0%" : "16%",
        }}
      >
        <Menu iconShape="square">
          {/* Logo & Menu Icon */}
          <MenuItem
            onClick={() => setIsCollapsed(!isCollapsed)}
            icon={
              isCollapsed ? (
                <ArrowForwardIosIcon className="dark:bg-slate-700 p-1 rounded-md dark:hover:bg-slate-700/50 bg-pureGray/40 hover:opacity-75 text-dark dark:text-light" />
              ) : undefined
            }
            style={{ margin: "10px 0 20px 0" }}
          >
            {!isCollapsed && (
              <Box
                display="flex"
                justifyContent="space-between"
                alignItems="center"
                ml="5px"
              >
                <Link href="/">
                  <Image
                    priority
                    src={Logo}
                    alt="logo"
                    className="w-[9rem] 800px:w-full object-cover"
                  />
                </Link>
                <IconButton
                  onClick={() => setIsCollapsed(!isCollapsed)}
                  className="inline-block"
                >
                  <ArrowBackIosIcon className="dark:bg-slate-700 p-1 rounded-md dark:hover:bg-slate-700/50 bg-pureGray/40 hover:opacity-75 text-dark dark:text-light" />
                </IconButton>
              </Box>
            )}
          </MenuItem>
          {!isCollapsed && (
            <Box mb="25px">
              <Box display="flex" justifyContent="center" alignItems="center">
                <Image
                  priority
                  alt="Admin-profile"
                  width={100}
                  height={100}
                  src={user.avatar ? user.avatar.url : avatarDefault}
                  style={{ cursor: "pointer", borderRadius: "50%" }}
                  className="border-4 border-gray-400/50 dark:border-slate-700 object-cover !cursor-default"
                />
              </Box>
              <Box
                textAlign="center"
                display="flex"
                alignItems="center"
                justifyContent="center"
                flexDirection="column"
              >
                <Typography
                  variant="h4"
                  className="!text-[20px] text-dark !font-Poppins cursor-default !Text-shadow dark:text-light"
                  sx={{ m: "5px 0 0 0" }}
                >
                  {user?.name}
                </Typography>
                <Box
                  display="flex"
                  flexDirection="row"
                  alignItems="center"
                  sx={{ m: "10px 0 0 0" }}
                >
                  <Typography
                    variant="h6"
                    className="font-Poppins !text-[12px] bg-pureGray/50 text-Pink dark:text-green !font-bold dark:bg-slate-700/50 !p-[2px] !px-2 rounded-md capitalize cursor-default"
                  >
                    {user?.role}
                  </Typography>
                  <ThemeSwitcher />
                </Box>
              </Box>
            </Box>
          )}

          <Box paddingLeft={isCollapsed ? undefined : "10%"}>
            <Item
              title="Dashboard"
              to="/admin"
              icon={<HomeIcon />}
              selected={selected}
              setSelected={setSelected}
            />
            <Typography
              variant="h5"
              sx={{ m: "15px 0 5px 2px" }}
              className="!text-[20px] !Text-shadow text-dark dark:text-light !font-medium !font-Poppins"
            >
              {!isCollapsed && "❖ Data"}
            </Typography>
            <Item
              title="Users"
              to="/admin/users"
              icon={<GroupsIcon />}
              selected={selected}
              setSelected={setSelected}
            />
            <Item
              title="Invoices"
              to="/admin/invoices"
              icon={<ReceiptIcon />}
              selected={selected}
              setSelected={setSelected}
            />
            <Typography
              variant="h5"
              sx={{ m: "15px 0 5px 2px" }}
              className="!text-[20px] !Text-shadow text-dark dark:text-light !font-medium !font-Poppins"
            >
              {!isCollapsed && "❖ Content"}
            </Typography>
            <Item
              title="Create Courses"
              to="/admin/create-course"
              icon={<VideoCallIcon />}
              selected={selected}
              setSelected={setSelected}
            />
            <Item
              title="Live Courses"
              to="/admin/courses"
              icon={<OndemandVideoIcon />}
              selected={selected}
              setSelected={setSelected}
            />
            <Typography
              variant="h5"
              sx={{ m: "15px 0 5px 2px" }}
              className="!text-[20px] !Text-shadow text-dark dark:text-light !font-medium !font-Poppins"
            >
              {!isCollapsed && "❖ Customization"}
            </Typography>
            <Item
              title="Hero-[Main Page]"
              to="/admin/hero"
              icon={<WebIcon />}
              selected={selected}
              setSelected={setSelected}
            />
            <Item
              title="FAQ's"
              to="/admin/faq"
              icon={<QuizIcon />}
              selected={selected}
              setSelected={setSelected}
            />
            <Item
              title="Categories"
              to="/admin/categories"
              icon={<CategoryIcon />}
              selected={selected}
              setSelected={setSelected}
            />
            <Typography
              variant="h5"
              sx={{ m: "15px 0 5px 2px" }}
              className="!text-[20px] !Text-shadow text-dark dark:text-light !font-medium !font-Poppins"
            >
              {!isCollapsed && "❖ Controllers"}
            </Typography>
            <Item
              title="Manage Team"
              to="/admin/team"
              icon={<PeopleIcon />}
              selected={selected}
              setSelected={setSelected}
            />
            <Typography
              variant="h6"
              sx={{ m: "15px 0 5px 2px" }}
              className="!text-[18px] !Text-shadow text-dark dark:text-light !font-medium !font-Poppins"
            >
              {!isCollapsed && "❖ Analytics"}
            </Typography>
            <Item
              title="Courses Analytics"
              to="/admin/courses-analytics"
              icon={<BarChartIcon />}
              selected={selected}
              setSelected={setSelected}
            />
            <Item
              title="Orders Analytics"
              to="/admin/orders-analytics"
              icon={<MapIcon />}
              selected={selected}
              setSelected={setSelected}
            />
            <Item
              title="Users Analytics"
              to="/admin/users-analytics"
              icon={<ManageHistoryIcon />}
              selected={selected}
              setSelected={setSelected}
            />
            <Typography
              variant="h6"
              sx={{ m: "15px 0 5px 2px" }}
              className="!text-[18px] !Text-shadow text-dark dark:text-light !font-medium !font-Poppins"
            >
              {!isCollapsed && "❖ Others"}
            </Typography>

            <button title="click-to-logout" onClick={() => LogoutHandler()}>
              <Item
                title="Logout"
                to=""
                icon={<ExitToAppIcon />}
                selected={selected}
                setSelected={setSelected}
              />
            </button>
          </Box>
        </Menu>
      </ProSidebar>
    </Box>
  );
};

export default Sidebar;
