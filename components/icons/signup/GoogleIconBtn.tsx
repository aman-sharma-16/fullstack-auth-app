"use client";

import { IconButton } from "@mui/material";
import GoogleIcon from "@mui/icons-material/Google";
import {
  authIconButtonDesign,
  authIconDesign,
} from "@/utilities/designUtils/ThirdPartyAuthIconsDesign";

const GoogleIconBtnSignup = () => {
  return (
    <IconButton style={authIconButtonDesign}>
      <GoogleIcon sx={authIconDesign} />
    </IconButton>
  );
};

export default GoogleIconBtnSignup;
