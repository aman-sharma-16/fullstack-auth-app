"use client";
import { Button } from "@mui/material";
import { useToast } from "../ui/use-toast";
import { useRouter } from "next/navigation";
import { signUpAction } from "@/actions/signUpAction";
import { useState } from "react";

type SignupSubmitBtnProps = {
  inputValue: {
    username: string;
    email: string;
    password: string;
  };
};

const SignupSubmitBtn = ({ inputValue }: SignupSubmitBtnProps) => {
  const [buttonDisable, setButtonDisable] = useState(false);

  const { toast } = useToast();
  const router = useRouter();
  const handleSubmit = async () => {
    !buttonDisable &&
      (await signUpAction(
        {
          username: inputValue.username,
          email: inputValue.email,
          password: inputValue.password,
        },
        router,
        toast,
        setButtonDisable
      ));
  };
  return (
    <Button
      className="md:scale-100 scale-90"
      variant="contained"
      sx={{
        color: `${buttonDisable ? "gray" : "white"}`,
        height: "34px",
        width: "160px",
        textTransform: "initial",
        borderRadius: "24px",
        marginTop: "8px",
        letterSpacing:"2.5px"
      }}
      style={{
        backgroundColor: "black",
      }}
      onClick={handleSubmit}
    >
      Sign up
    </Button>
  );
};

export default SignupSubmitBtn;
