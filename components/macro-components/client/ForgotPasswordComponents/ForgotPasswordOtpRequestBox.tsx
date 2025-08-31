"use client";
import { FormEvent, useState } from "react";
import EmailOutlinedIcon from "@mui/icons-material/EmailOutlined";
import { IconProperties } from "@/utilities/designUtils/IconAndIconButtonDesign";
import InputField from "@/components/micro-components/client/InputFieldComponent/InputField";
import ForgotPasswordOtpRequestButton from "@/components/buttons/ForgotPassword/OtpRequestButton";

const ForgotPasswordOtpRequestBox = () => {
  const [inputValue, setInputValue] = useState({
    email: "",
  });
  return (
    <div className="relative bg-white/30 h-[220px] md:h-[260px] w-72 md:w-[332px] mx-auto rounded-2xl backdrop-blur-lg border-gray-300 shadow-xl flex flex-col justify-center pt-4 z-[2] top-[20dvh]">
      <h1 className="relative md:text-xl font-bold md:mb-8 text-lg mb-6 md:pl-8 pl-7 text-black tracking-[1px]">
        Verification
      </h1>

      <form
        onSubmit={(event: FormEvent<HTMLFormElement>) => {
          event.preventDefault();
        }}
        className="relative flex flex-col items-center justify-center gap-y-4"
      >
        <InputField
          inputName="email"
          required
          Label="Email"
          type="text"
          inputValue={inputValue}
          setValue={setInputValue}
          icon={<EmailOutlinedIcon sx={IconProperties} />}
        />

        <ForgotPasswordOtpRequestButton
          btnName="Submit"
          inputValue={inputValue}
        />
      </form>
    </div>
  );
};

export default ForgotPasswordOtpRequestBox;
