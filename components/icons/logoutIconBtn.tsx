"use client";
import { Button } from "@mui/material";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useToast } from "../ui/use-toast";
import { logoutAction } from "@/actions/logoutAction";
import { Logout } from "@mui/icons-material";

const LogoutBtn = () => {
  const [buttonDisable, setButtonDisable] = useState(false);
  const router = useRouter();
  const { toast } = useToast();

  const handleSubmit = async () => {
    !buttonDisable && (await logoutAction(router, toast, setButtonDisable));
  };
  return (
    <Button
      variant="contained"
      style={{
        backgroundColor: "black",
        textTransform: "none",
        color: `${buttonDisable ? "gray" : "white"}`,
      }}
      className="w-full h-9 flex justify-center items-center tracking-[1.5px] rounded-md text-[0.9rem] font-medium"
      onClick={handleSubmit}
    >
      <Logout />
    </Button>
  );
};

export default LogoutBtn;
