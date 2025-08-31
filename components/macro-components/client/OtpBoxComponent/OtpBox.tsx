"use client";
import "./OtpBox.css";
import OTPSubmitButton from "@/components/buttons/OTPButtons";
import ResendOtpButton from "@/components/buttons/ResendOtpButton";
import OTPInput from "@/components/micro-components/client/OTPInputs";
import { useState } from "react";

const OtpBox = () => {
  const [otp, setVerifyOtp] = useState<string | null>(null);
  return (
    <div className="otpContainer">

      <h3 className="otpHeader">
        OTP VERIFICATION
      </h3>

      <div className="otpValueBox">
        <OTPInput setVerifyOtp={setVerifyOtp} />
      </div>

      <OTPSubmitButton otp={otp as string} />

      <ResendOtpButton />
      
    </div>
  );
};

export default OtpBox;
