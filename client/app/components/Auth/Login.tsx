"use client";
import React, { FC, useEffect, useState } from "react";
import { useFormik } from "formik";
import * as Yup from "yup";
import { FaEye, FaEyeSlash, FaGithub } from "react-icons/fa";
import { FcGoogle } from "react-icons/fc";
import { styles } from "../../styles/style";
import Image from "next/image";
import Logo from "../../../public/assets/GrowthUpSkills.svg";
import { useLoginMutation } from "../../../redux/features/auth/authApi";
import toast from "react-hot-toast";
import { signIn } from "next-auth/react";

type Props = {
  setRoute: (route: string) => void;
  setOpen: (open: boolean) => void;
};

const schema = Yup.object().shape({
  email: Yup.string()
    .matches(
      /^[A-Z0-9._%+-]+@gmail\.com$/i,
      "Email must be a valid Gmail address (example@gmail.com)",
    )
    .required("Please enter your email!"),

  password: Yup.string()
    .min(6, "Password must be at least 6 characters long")
    .matches(
      /^(?=.*[A-Z])(?=.*[a-z])(?=.*\d)(?=.*[!@#$%^&*_\-]).{6,}$/,
      "Password must include 1 uppercase, 1 lowercase, 1 number, and 1 special symbol",
    )
    .required("Please enter your password!"),
});

const Login: FC<Props> = ({ setRoute, setOpen }) => {
  const [show, setShow] = useState(false);
  const [login, { isSuccess, error }] = useLoginMutation();

  const formik = useFormik({
    initialValues: {
      email: "",
      password: "",
    },
    validationSchema: schema,
    onSubmit: async ({ email, password }) => {
      await login({ email, password });
    },
  });

  useEffect(() => {
    if (isSuccess) {
      toast.success("Login Successfully!");
      setOpen(false);
    }

    if (error) {
      if ("data" in error) {
        const errorData = error as any;
        toast.error(errorData.data.message);
      }
    }
  }, [isSuccess, error]);

  const { errors, touched, values, handleChange, handleSubmit } = formik;

  return (
    <div className="w-full px-10">
      <h1
        className={`${styles.title} Text-shadow font-semibold flex items-center justify-center`}
      >
        Login&nbsp;<span className="max-500px:hidden">to</span>&nbsp;
        <Image
          priority
          src={Logo}
          alt="logo"
          className="w-[9rem] mb-3 object-cover max-500px:hidden"
        />
      </h1>
      <form onSubmit={handleSubmit} className="mt-10">
        <label
          htmlFor="email"
          className={`${styles.label} !text-sm Text-shadow`}
        >
          Enter your Email:
        </label>
        <input
          type="email"
          name=""
          placeholder="example@gmail.com"
          id="email"
          value={values.email}
          onChange={handleChange}
          className={`${errors.email && touched.email && "border-red-500"} ${
            styles.Input
          } `}
        />
        {errors.email && touched.email && (
          <span className="text-red-500 pt-2 block">{errors.email}</span>
        )}
        <div className="w-full mt-5 relative mb-1">
          <label
            htmlFor="password"
            className={`${styles.label} !text-sm Text-shadow`}
          >
            Enter your Password:
          </label>
          <input
            type={!show ? "password" : "text"}
            name="password"
            placeholder="password"
            value={values.password}
            onChange={handleChange}
            id="password"
            className={`${
              errors.password && touched.password && "border-red-500"
            } ${styles.Input} `}
          />
          {!show ? (
            <FaEye
              className="absolute bottom-3 right-2 cursor-pointer"
              onClick={() => setShow(true)}
            />
          ) : (
            <FaEyeSlash
              className="absolute bottom-3 right-2 cursor-pointer"
              onClick={() => setShow(false)}
            />
          )}
          {errors.password && touched.password && (
            <span className="text-red-500 pt-2 block">{errors.password}</span>
          )}
        </div>
        <div className="w-full mt-10">
          <button type="submit" className={`${styles.Button}`}>
            Login
          </button>
        </div>
        <br />
        <div className=" mt-3 grid grid-cols-3 items-center">
          <hr className="dark:border-pureGray/50" />
          <p className="text-center font-semibold text-[12px] Text-shadow">
            OR | &nbsp; Not have any account ?
          </p>
          <hr className="dark:border-pureGray/50" />
        </div>
        <h5 className="flex items-center justify-center my-2">
          <span
            onClick={() => setRoute("Sign-up")}
            className="text-pureGray uppercase dark:text-gray-400 font-semibold underline hover:no-underline duration-200 cursor-pointer text-[14px] px-2"
          >
            Sign Up
          </span>
        </h5>
        <div className="flex items-center justify-center mt-5 gap-6">
          <FcGoogle
            onClick={() => signIn("google")}
            size={30}
            className="cursor-pointer hover:opacity-70"
          />
          <FaGithub
            onClick={() => signIn("github")}
            size={30}
            className="cursor-pointer  hover:text-white bg-white text-black hover:bg-black rounded-full duration-500"
          />
        </div>
      </form>
    </div>
  );
};

export default Login;
