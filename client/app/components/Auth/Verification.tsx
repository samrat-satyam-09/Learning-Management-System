import { useActivationMutation } from "@/redux/features/auth/authApi";
import { styles } from "../../styles/style";
import React, { FC, useEffect, useRef, useState } from "react";
import { toast } from "react-hot-toast";
import { VscWorkspaceTrusted } from "react-icons/vsc";
import { useSelector } from "react-redux";

type Props = {
  setRoute: (route: string) => void;
};

type VerifyNumber = {
  "0": string;
  "1": string;
  "2": string;
  "3": string;
};

const Verification: FC<Props> = ({ setRoute }) => {
  const [invalidError, setInvalidError] = useState<boolean>(false);

  const { token } = useSelector((state: any) => state.auth);
  const [activation, { isSuccess, error }] = useActivationMutation();

  useEffect(() => {
    if (isSuccess) {
      toast.success("Account activated successfully!");
      setRoute("Login");
    }
    if (error) {
      if ("data" in error) {
        const errorData = error as any;
        toast.error(errorData.data.message);
        setInvalidError(true);
      } else {
        console.log("An error occurred while activating your account:", error);
      }
    }
  }, [isSuccess, error]);

  const inputRefs = [
    useRef<HTMLInputElement>(null),
    useRef<HTMLInputElement>(null),
    useRef<HTMLInputElement>(null),
    useRef<HTMLInputElement>(null),
  ];

  const [verifyNumber, setVerifyNumber] = useState<VerifyNumber>({
    "0": "",
    "1": "",
    "2": "",
    "3": "",
  });

  const verificationHandler = async () => {
    const verificationNumber = Object.values(verifyNumber).join("");
    if (verificationNumber.length !== 4) {
      setInvalidError(true);
      return;
    }
    await activation({
      activation_token: token,
      activation_code: verificationNumber,
    });
  };

  // ── Manual input: allow only 1 digit, auto-advance ──
  const handleInputChange = (index: number, value: string) => {
    setInvalidError(false);
    const digit = value.replace(/\D/g, "").slice(-1); // digits only, last char
    const newVerifyNumber = { ...verifyNumber, [index]: digit };
    setVerifyNumber(newVerifyNumber);

    if (digit === "" && index > 0) {
      inputRefs[index - 1].current?.focus();
    } else if (digit.length === 1 && index < 3) {
      inputRefs[index + 1].current?.focus();
    }
  };

  // ── Paste: split 4-digit OTP across all boxes ──
  const handlePaste = (e: React.ClipboardEvent<HTMLInputElement>) => {
    e.preventDefault();
    setInvalidError(false);

    const pasted = e.clipboardData
      .getData("text")
      .replace(/\D/g, "") // strip non-digits
      .slice(0, 4);

    if (pasted.length === 0) return;

    const newVerifyNumber = { ...verifyNumber };
    pasted.split("").forEach((char, i) => {
      if (i < 4) newVerifyNumber[i.toString() as keyof VerifyNumber] = char;
    });
    setVerifyNumber(newVerifyNumber);

    // focus the last filled box (or box 3 if full)
    const lastIndex = Math.min(pasted.length - 1, 3);
    inputRefs[lastIndex].current?.focus();
  };

  // ── Backspace on empty box → go back ──
  const handleKeyDown = (index: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    if (
      e.key === "Backspace" &&
      verifyNumber[index.toString() as keyof VerifyNumber] === "" &&
      index > 0
    ) {
      inputRefs[index - 1].current?.focus();
    }
  };

  return (
    <div>
      <h1
        className={`${styles.title} Text-shadow font-semibold flex items-center justify-center`}
      >
        Verify Account
      </h1>
      <br />
      <div className="w-full flex items-center justify-center">
        <div className="w-[80px] h-[80px] rounded-full bg-green/75 dark:bg-green flex items-center justify-center Box-Shadow">
          <VscWorkspaceTrusted size={40} className="font-bolder Text-shadow" />
        </div>
      </div>
      <br />
      <br />
      <div className="m-auto flex items-center justify-around">
        {Object.keys(verifyNumber).map((key, index) => (
          <input
            key={key}
            type="number"
            placeholder="*"
            maxLength={1}
            value={verifyNumber[key as keyof VerifyNumber]}
            ref={inputRefs[index]}
            onChange={(e) => handleInputChange(index, e.target.value)}
            onPaste={handlePaste}
            onKeyDown={(e) => handleKeyDown(index, e)}
            className={`w-[65px] h-[65px] bg-Gray/50 dark:bg-dark border-[3px] border-pureGray/50 dark:border-Gray/75 rounded-[10px] flex items-center text-black dark:text-light text-2xl text-center Text-shadow font-semibold justify-center placeholder:text-2xl placeholder:flex placeholder:text-center placeholder:text-pureGray/50 font-Poppins outline-none ${
              invalidError
                ? "shake !border-red-500"
                : "border-pureGray/50 dark:border-Gray/75"
            }`}
          />
        ))}
      </div>
      <br />
      <br />
      <div className="w-full flex justify-center">
        <button
          onClick={verificationHandler}
          className={`${styles.Button} mb-5`}
        >
          Verify OTP
        </button>
      </div>
      <br />
      <div className=" mt-3 grid grid-cols-3 items-center">
        <hr className="dark:border-pureGray/50" />
        <p className="text-center font-semibold text-[12px] Text-shadow">
          OR | &nbsp; Back to
        </p>
        <hr className="dark:border-pureGray/50" />
      </div>
      <h5 className="flex items-center justify-center mt-2">
        <span
          onClick={() => setRoute("Login")}
          className="text-pureGray uppercase dark:text-gray-400 font-semibold underline hover:no-underline duration-200 cursor-pointer text-[14px] px-2"
        >
          Sign in
        </span>
      </h5>
    </div>
  );
};

export default Verification;
