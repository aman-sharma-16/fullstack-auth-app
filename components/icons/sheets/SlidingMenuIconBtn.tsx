import {
  IconButtonProperties,
  IconProperties,
} from "@/utilities/designUtils/IconAndIconButtonDesign";
import { Menu } from "@mui/icons-material";
import { IconButton } from "@mui/material";
import React from "react";

const SlidingMenuIconBtn = () => {
  return (
    <IconButton sx={IconButtonProperties}>
      <Menu sx={IconProperties} className="text-black dark:text-white" />
    </IconButton>
  );
};

export default SlidingMenuIconBtn;
