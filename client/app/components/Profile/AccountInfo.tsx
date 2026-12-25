import Image from "next/image";
import React, { FC, useEffect, useState } from "react";
import UserImg from "../../../public/user.png";
import AddAPhotoIcon from "@mui/icons-material/AddAPhoto";
import { styles } from "../../styles/style";
import {
  useUpdateAvatarMutation,
  useUpdateProfileNameMutation,
} from "../../../redux/features/user/userApi";
import { useLoadUserQuery } from "../../../redux/features/api/apiSlice";
import toast from "react-hot-toast";

type Props = {
  avatar: string | null;
  user: any;
};

const AccountInfo: FC<Props> = ({ avatar, user }) => {
  // FIX: Always keep controlled values (no undefined)
  const [name, setName] = useState(user?.name ?? "");
  const [loadUser, setLoadUser] = useState(false);

  const [updateAvatar, { isSuccess, error }] = useUpdateAvatarMutation();
  const [updateProfileName, { isSuccess: success, error: errors }] =
    useUpdateProfileNameMutation();

  useLoadUserQuery(undefined, { skip: loadUser ? false : true });

  // handle image upload safely
  const imageHandler = async (e: any) => {
    if (!e.target.files?.[0]) return;
    e.preventDefault();

    const fileReader = new FileReader();

    fileReader.onload = () => {
      if (fileReader.readyState === 2) {
        const avatar = fileReader.result;
        updateAvatar({ avatar });
      }
    };

    fileReader.readAsDataURL(e.target.files[0]);
  };

  // handle update success & errors
  useEffect(() => {
    if (isSuccess) {
      setLoadUser(true);
      toast.success("Profile picture updated successfully");
    }

    if (success) {
      setLoadUser(true);
      toast.success("Your name updated successfully");
    }

    if (error || errors) {
      console.error(error || errors);
    }
  }, [isSuccess, error, success, errors]);

  // form submit
  const handleSubmit = async (e: any) => {
    e.preventDefault();
    if (name === user?.name) {
      toast.error("Name can't be same as previous one");
    } else {
      await updateProfileName({ name });
    }
  };

  return (
    <>
      <div className="w-full flex justify-center">
        <div className="relative">
          <label htmlFor="avatar">
            <Image
              priority
              src={
                user?.avatar?.url
                  ? user.avatar.url
                  : avatar
                  ? avatar
                  : UserImg
              }
              alt="user-profile-image"
              width={120}
              height={120}
              className="w-[120px] h-[120px] cursor-pointer rounded-full border-4 border-gray-400/50 dark:border-slate-700/70 p-[2px] object-cover"
            />
          </label>

          <input
            type="file"
            id="avatar"
            accept="image/png,image/jpg,image/jpeg,image/webp"
            onChange={imageHandler}
            className="hidden"
          />

          <label htmlFor="avatar">
            <div className="w-[25px] h-[25px] rounded-full absolute bottom-2 right-2 flex items-center justify-center cursor-pointer opacity-70">
              <AddAPhotoIcon className="z-1" />
            </div>
          </label>
        </div>
      </div>

      <br />
      <br />

      <div className="w-full pl-6 800px:pl-10">
        <form onSubmit={handleSubmit}>
          <div className="800px:w-[50%] m-auto block pb-4">
            {/* NAME FIELD */}
            <div className="w-[100%]">
              <label className="block Text-shadow">Full Name</label>
              <input
                type="text"
                value={name ?? ""} // FIX: always controlled
                required
                onChange={(e) => setName(e.target.value)}
                className={`${styles.Input} !w-[95%] 800px:!w-[100%] !mb-6`}
              />
            </div>

            {/* EMAIL FIELD */}
            <div className="w-[100%]">
              <label className="block Text-shadow">Email</label>
              <input
                type="text"
                readOnly
                required
                title="email can't change"
                value={user?.email ?? ""} // FIX: controlled fallback
                className={`${styles.Input} !w-[95%] 800px:!w-[100%] !mb-6 !opacity-75 cursor-not-allowed`}
              />
            </div>

            <div className="flex justify-center">
              <button
                type="submit"
                className={`${styles.Button} !w-[50%] 800px:!w-[75%] !mt-6`}
              >
                Update
              </button>
            </div>
          </div>
        </form>
      </div>
    </>
  );
};

export default AccountInfo;
