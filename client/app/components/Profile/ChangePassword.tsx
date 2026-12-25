import React, { FC, useEffect, useState } from "react";
import { styles } from "../../styles/style";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import { useUpdatePasswordMutation } from "../../../redux/features/user/userApi";
import toast from "react-hot-toast";

type Props = {};

const ChangePassword: FC<Props> = (props) => {
  const [currentPassword, setOldPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [show, setShow] = useState(false);
  const [show1, setShow1] = useState(false);
  const [show2, setShow2] = useState(false);

  const [updatePassword, { isSuccess, error }] = useUpdatePasswordMutation();

  const passwordChangeHandler = async (e: any) => {
    e.preventDefault();
    // API call to change password
    const strongPasswordRegex =
      /^(?=.*[A-Z])(?=.*[a-z])(?=.*\d)(?=.*[!@#$%^&*_\-]).{6,}$/;

    if (newPassword !== confirmPassword) {
      toast.error("Password & confirm password do not match!");
    } else if (newPassword.length < 6) {
      toast.error("Password must be at least 6 characters long!");
    } else if (!strongPasswordRegex.test(newPassword)) {
      toast.error(
        "Password must include 1 uppercase, 1 lowercase, 1 number, and 1 special symbol",
      );
    } else {
      await updatePassword({ currentPassword, newPassword });
    }
  };

  useEffect(() => {
    if (isSuccess) {
      toast.success("Password updated successfully!");
      setOldPassword("");
      setNewPassword("");
      setConfirmPassword("");
    }
    if (error) {
      if ("data" in error) {
        const errorData = error as any;
        toast.error(errorData.data.message);
      }
    }
  }, [isSuccess, error]);

  return (
    <div className="w-full pl-7 px-2 800px:px-5 800px:pl-0">
      <h1
        className={`${styles.title} Text-shadow font-semibold flex items-center justify-center`}
      >
        Change Password
      </h1>
      <div className="w-full">
        <form
          className="flex flex-col items-center"
          onSubmit={passwordChangeHandler}
        >
          <div className="relative w-[100%] 800px:w-[60%] mt-5">
            <label className="block Text-shadow">Current Password</label>
            <input
              placeholder="Enter your current password"
              type={!show ? "password" : "text"}
              value={currentPassword}
              required
              onChange={(e) => setOldPassword(e.target.value)}
              className={`${styles.Input} !w-[95%] 800px:!w-[100%] !mb-6`}
            />
            {!show ? (
              <FaEye
                className="absolute bottom-9 right-5 500px:right-10 opacity-50 800px:right-2 cursor-pointer"
                onClick={() => setShow(true)}
              />
            ) : (
              <FaEyeSlash
                className="absolute bottom-9 right-5 500px:right-10 opacity-50 800px:right-2 cursor-pointer"
                onClick={() => setShow(false)}
              />
            )}
          </div>
          <div className="relative w-[100%] 800px:w-[60%]">
            <label className="block Text-shadow">New Password</label>
            <input
              placeholder="Enter your new password"
              type={!show1 ? "password" : "text"}
              value={newPassword}
              required
              onChange={(e) => setNewPassword(e.target.value)}
              className={`${styles.Input} !w-[95%] 800px:!w-[100%] !mb-6`}
            />
            {!show1 ? (
              <FaEye
                className="absolute bottom-9 right-5 500px:right-10 opacity-50 800px:right-2 cursor-pointer"
                onClick={() => setShow1(true)}
              />
            ) : (
              <FaEyeSlash
                className="absolute bottom-9 right-5 500px:right-10 opacity-50 800px:right-2 cursor-pointer"
                onClick={() => setShow1(false)}
              />
            )}
          </div>
          <div className="relative w-[100%] 800px:w-[60%]">
            <label className="block Text-shadow">Confirm Password</label>
            <input
              placeholder="Enter your confirm password"
              type={!show2 ? "password" : "text"}
              value={confirmPassword}
              required
              onChange={(e) => setConfirmPassword(e.target.value)}
              className={`${styles.Input} !w-[95%] 800px:!w-[100%] !mb-6`}
            />
            {!show2 ? (
              <FaEye
                className="absolute bottom-9 right-5 500px:right-10 opacity-50 800px:right-2 cursor-pointer"
                onClick={() => setShow2(true)}
              />
            ) : (
              <FaEyeSlash
                className="absolute bottom-9 right-5 500px:right-10 opacity-50 800px:right-2 cursor-pointer"
                onClick={() => setShow2(false)}
              />
            )}
          </div>
          <div className="flex justify-center">
            <button
              type="submit"
              className={`${styles.Button} !w-[100%] !px-10 !mt-6`}
            >
              Update
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ChangePassword;
