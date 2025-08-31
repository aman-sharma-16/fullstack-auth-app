"use client";
import OTPInput from "@/components/micro-components/client/OTPInputs";
import "@/components/macro-components/client/OtpBoxComponent/OtpBox.css";
import { useState } from "react";
import ForgotPasswordVerifyOtpButton from "@/components/buttons/ForgotPassword/VerifyOtpButton";
import ForgotPasswordResendOtpButton from "@/components/buttons/ForgotPassword/ResendOtpButton";

const ForgotPasswordVerifyOtpBox = () => {
  const [otpResetPassword, setVerifyOtpResetPassword] = useState<string | null>(
    null
  );
  return (
    <div className="otpContainer">
      <h3 className="otpHeader">OTP VERIFICATION</h3>
      <div className="otpValueBox">
        <OTPInput setVerifyOtp={setVerifyOtpResetPassword} />
      </div>
      <ForgotPasswordVerifyOtpButton otp={otpResetPassword as string} />
      <ForgotPasswordResendOtpButton />
    </div>
  );
};

export default ForgotPasswordVerifyOtpBox;
