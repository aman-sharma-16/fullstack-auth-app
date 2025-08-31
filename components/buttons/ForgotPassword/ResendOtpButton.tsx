"use client";
import { Button } from "@mui/material";
import { useState } from "react";
import { useToast } from "../../ui/use-toast";
import CountDown from "../../micro-components/client/CountDown";
import { useRouter } from "next/navigation";
import { getOtpForForgotPasswordAction } from "@/actions/getOtpForForgotPasswordAction";
import customBreakpoints from "@/constants/screenBreakpoints";

const ForgotPasswordResendOtpButton = () => {
  const [buttonDisable, setButtonDisable] = useState(false);
  const [mountTimer, setMountTimer] = useState(false);
  const { toast } = useToast();
  const router = useRouter();

  const handleSubmit = async () => {
    const data = localStorage.getItem("email") || "";
    !buttonDisable &&
      (await getOtpForForgotPasswordAction(
        data,
        toast,
        router,
        setButtonDisable,
        setMountTimer
      ));
  };
  return (
    <>
      <Button
        variant="text"
        style={{
          textTransform: "none",
          color: `${buttonDisable ? "rgba(0,0,0,0.4)" : "black"}`,
          fontWeight: "bold",
          position: "relative",
          width: "120px",
          height: "24px",
          fontSize: "0.9rem",
          borderRadius: "24px",
          paddingTop: "8px",
        }}
        onClick={handleSubmit}
        sx={{
          marginBlock : "4px",
          marginInline : "27.5%",
          [customBreakpoints.md] :{
            marginTop : "1rem",
            marginBottom : "1.75rem",
            marginInline : "34%"
          }
        }}
        className="scale-75 md:scale-100"
      >
        resend OTP
      </Button>
      {mountTimer && (
        <div className="w-full flex justify-center items-center">
          <CountDown seconds={120} />
        </div>
      )}
    </>
  );
};

export default ForgotPasswordResendOtpButton;
