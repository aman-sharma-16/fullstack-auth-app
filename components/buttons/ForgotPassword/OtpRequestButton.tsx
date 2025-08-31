"use client";
import { useState } from "react";
import { useToast } from "../../ui/use-toast";
import { useRouter } from "next/navigation";
import { Button } from "@mui/material";
import { getOtpForForgotPasswordAction } from "@/actions/getOtpForForgotPasswordAction";

type ForgotPasswordOtpRequestButtonProps = {
  btnName: string;
  inputValue: {
    email: string;
  };
};

const ForgotPasswordOtpRequestButton = ({
  btnName,
  inputValue,
}: ForgotPasswordOtpRequestButtonProps) => {
  const [buttonDisable, setButtonDisable] = useState(false);
  const { toast } = useToast();
  const router = useRouter();

  const handleSubmit = async () => {
    !buttonDisable &&
      (await getOtpForForgotPasswordAction(
        inputValue.email,
        toast,
        router,
        setButtonDisable
      ));
  };

  return (
    <Button
      onClick={handleSubmit}
      variant="contained"
      sx={{
        color: `${buttonDisable ? "gray" : "white"}`,
        position: "relative",
        borderRadius: "24px",
        fontSize: "14px",
        width: "140px",
        marginBlock: "16px",
        paddingTop: "7px",
      }}
      style={{
        backgroundColor: "black",
        textTransform: "capitalize",
        letterSpacing: "2.5px",
      }}
      className="scale-[0.8] md:scale-100 h-[36px] md:h-[30px]"
    >
      {btnName}
    </Button>
  );
};

export default ForgotPasswordOtpRequestButton;
