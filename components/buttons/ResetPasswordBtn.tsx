"use client";
import { resetPasswordAction } from "@/actions/resetPasswordAction";
import { Button } from "@mui/material";
import { useState } from "react";
import { useToast } from "../ui/use-toast";
import { useRouter } from "next/navigation";

type ResetPasswordBtnProps = {
  inputValue: {
    newPassword: string;
    confirmPassword: string;
  };
};

const ResetPasswordBtn = ({ inputValue }: ResetPasswordBtnProps) => {
  const [buttonDisable, setButtonDisable] = useState(false);
  const { toast } = useToast();
  const router = useRouter();

  const handleSubmit = async () => {
    !buttonDisable &&
      (await resetPasswordAction(inputValue, router, toast, setButtonDisable));
  };
  return (
    <Button
      onClick={handleSubmit}
      variant="contained"
      sx={{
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
        color: `${buttonDisable ? "gray" : "white"}`,
      }}
      className="scale-[0.8] md:scale-100 h-[36px] md:h-[30px]"
    >
      Submit
    </Button>
  );
};

export default ResetPasswordBtn;
