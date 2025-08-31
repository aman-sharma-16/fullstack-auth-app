"use client";

import { IconButton, Tooltip } from "@mui/material";
import LogoutIcon from "@mui/icons-material/Logout";
import { useRouter } from "next/navigation";
import {
  IconButtonPropertiesLeftNav,
  IconProperties,
} from "@/utilities/designUtils/IconAndIconButtonDesign";
import { useState } from "react";
import { useToast } from "@/components/ui/use-toast";
import { logoutAction } from "@/actions/logoutAction";

const LogoutIconBtn = () => {
  const [buttonDisable, setButtonDisable] = useState(false);
  const router = useRouter();
  const { toast } = useToast();

  const handleSubmit = async () => {
    !buttonDisable && (await logoutAction(router, toast, setButtonDisable));
  };
  return (
    <Tooltip title={"LogOut"} arrow placement="right" enterDelay={1000}>
      <IconButton
        sx={IconButtonPropertiesLeftNav}
        onClick={handleSubmit}
        disabled={buttonDisable}
      >
        <LogoutIcon sx={IconProperties} className="dark:text-white" />
      </IconButton>
    </Tooltip>
  );
};

export default LogoutIconBtn;
