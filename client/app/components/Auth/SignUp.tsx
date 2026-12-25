"use client";
import React, { FC, useEffect, useState } from "react";
import { useFormik } from "formik";
import * as Yup from "yup";
import { FaEye, FaEyeSlash, FaGithub } from "react-icons/fa";
import { FcGoogle } from "react-icons/fc";
import { styles } from "../../styles/style";
import Image from "next/image";
import Logo from "../../../public/assets/GrowthUpSkills.svg";
import { useRegisterMutation } from "@/redux/features/auth/authApi";
import toast from "react-hot-toast";
import { signIn } from "next-auth/react";

type Props = { setRoute: (route: string) => void };

const schema = Yup.object().shape({
  name: Yup.string()
    .required("Please enter your name!")
    .min(3, "Name must be at least 3 characters"),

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

const SignUp: FC<Props> = ({ setRoute }) => {
  const [show, setShow] = useState(false);
  const [register, { data, isSuccess, error }] = useRegisterMutation();

  useEffect(() => {
    if (isSuccess) {
      const message = data?.message || "Registration Successfully";
      toast.success(message);
      setRoute("Verification");
    }
    if (error) {
      if ("data" in error) {
        const errorData = error as any;
        toast.error(errorData.data.message);
      }
    }
  }, [isSuccess, error]);

  const formik = useFormik({
    initialValues: {
      name: "",
      email: "",
      password: "",
    },
    validationSchema: schema,
    onSubmit: async ({ name, email, password }) => {
      const data = {
        name,
        email,
        password,
      };
      await register(data);
    },
  });

  const { errors, touched, values, handleChange, handleSubmit } = formik;

  return (
    <div className="w-full px-10">
      <h1
        className={`${styles.title} Text-shadow font-semibold flex items-center justify-center`}
      >
        Join&nbsp;<span className="max-500px:hidden">Today</span>&nbsp;
        <Image
          priority
          src={Logo}
          alt="logo"
          className="w-[9rem] mb-3 object-cover max-500px:hidden"
        />
      </h1>
      <form onSubmit={handleSubmit} className="mt-5">
        <div className="mb-3">
          <label
            htmlFor="name"
            className={`${styles.label} !text-sm Text-shadow`}
          >
            Enter your Name:
          </label>
          <input
            type="text"
            name=""
            placeholder="name"
            id="name"
            value={values.name}
            onChange={handleChange}
            className={`${errors.name && touched.name && "border-red-500"} ${
              styles.Input
            } `}
          />
          {errors.name && touched.name && (
            <span className="text-red-500 pt-2 block">{errors.name}</span>
          )}
        </div>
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
        </div>
        {errors.password && touched.password && (
          <span className="text-red-500 pt-2 block">{errors.password}</span>
        )}
        <div className="w-full mt-10">
          <button type="submit" className={`${styles.Button}`}>
            SignUp
          </button>
        </div>
        <br />
        <div className=" mt-3 grid grid-cols-3 items-center">
          <hr className="dark:border-pureGray/50" />
          <p className="text-center font-semibold text-[12px] Text-shadow">
            OR | &nbsp; Already have an account ?
          </p>
          <hr className="dark:border-pureGray/50" />
        </div>
        <h5 className="flex items-center justify-center my-2">
          <span
            onClick={() => setRoute("Login")}
            className="text-pureGray uppercase dark:text-gray-400 font-semibold underline hover:no-underline duration-200 cursor-pointer text-[14px] px-2"
          >
            Sign in
          </span>
        </h5>
        <div className="flex items-center justify-center mt-3 gap-6">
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

export default SignUp;
