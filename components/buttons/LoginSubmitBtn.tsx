"use client";
import { Button } from "@mui/material";
import { useState } from "react";
import { useToast } from "../ui/use-toast";
import { loginAction } from "@/actions/loginAction";
import { useRouter } from "next/navigation";

type LoginSubmitBtnProps = {
  inputValue: {
    username: string;
    password: string;
  };
};

const LoginSubmitBtn = ({inputValue}: LoginSubmitBtnProps) => {
  const [buttonDisable, setButtonDisable] = useState(false);
  const router = useRouter();
  const { toast } = useToast();
  const handleSubmit = async () => {
    !buttonDisable &&
      (await loginAction(
        {
          username: inputValue.username,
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
        height: "34px",
        width: "160px",
        textTransform: "capitalize",
        borderRadius: "24px",
        color: `${buttonDisable ? "gray" : "white"}`,
        letterSpacing : "2.5px"
      }}
      style={{
        backgroundColor: "black",
      }}
      onClick={handleSubmit}
    >
      Login
    </Button>
  );
};

export default LoginSubmitBtn;
