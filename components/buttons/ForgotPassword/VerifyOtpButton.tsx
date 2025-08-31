"use client";
import { Button } from "@mui/material";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useToast } from "../../ui/use-toast";
import { verifyForgotPasswordAction } from "@/actions/otpVerifyForgotPasswordAction";
import customBreakpoints from "@/constants/screenBreakpoints";

const ForgotPasswordVerifyOtpButton = ({ otp }: { otp: string }) => {
  const [buttonDisable, setButtonDisable] = useState(false);
  const router = useRouter();
  const { toast } = useToast();

  const handleSubmit = async () => {
    !buttonDisable &&
      (await verifyForgotPasswordAction(
        {
          verificationCode: otp,
        },
        router,
        toast,
        setButtonDisable
      ));
  };
  return (
    <Button
      style={{
        width: "140px",
        position: "relative",
        backgroundColor: "black",
        fontSize: "0.85rem",
        borderRadius: "24px",
        color: `${buttonDisable ? "gray" : "white"}`,
        paddingTop: "6px",
        textTransform: "capitalize",
        letterSpacing: "2.5px",
      }}
      onClick={handleSubmit}
      sx={{
        height: "36px",
        marginInline: "24%",
        [customBreakpoints.md]: {
          height: "30px",
          marginInline: "32%",
        },
      }}
      className="scale-75 md:scale-100"
    >
      Continue
    </Button>
  );
};

export default ForgotPasswordVerifyOtpButton;
