"use client";

import ResetPasswordBtn from "@/components/buttons/ResetPasswordBtn";
import PasswordField from "@/components/micro-components/client/PasswordFieldComponent/PasswordField";
import { FormEvent, useState } from "react";


const ResetPassword = () => {
  const [inputValue, setInputValue] = useState({
    newPassword: "",
    confirmPassword: "",
  });

  return (
    <div className="relative bg-white/30 md:h-[332px] md:w-[332px] w-72 h-72 mx-auto rounded-2xl backdrop-blur-lg border-gray-300 shadow-xl flex flex-col justify-center pt-4 z-[2] top-[20dvh]">
      <h1 className="relative md:text-xl font-bold md:mb-8 text-lg mb-6 md:pl-8 pl-7 text-black tracking-[1px]">
        Set password
      </h1>

      <form
        onSubmit={(event: FormEvent<HTMLFormElement>) => {
          event.preventDefault();
        }}
        className="relative flex flex-col items-center justify-center gap-y-4"
      >
        <PasswordField
          inputName="newPassword"
          required
          Label="New Password"
          inputValue={inputValue}
          setValue={setInputValue}
        />

        <PasswordField
          inputName="confirmPassword"
          required
          Label="Confirm password"
          inputValue={inputValue}
          setValue={setInputValue}
        />

        <ResetPasswordBtn inputValue={inputValue} />
      </form>
    </div>
  );
};

export default ResetPassword;
