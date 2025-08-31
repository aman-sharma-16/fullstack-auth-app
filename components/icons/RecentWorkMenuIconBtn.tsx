"use client";

import {
  IconButtonProperties,
  IconProperties,
} from "@/utilities/designUtils/IconAndIconButtonDesign";
import { MoreVertRounded } from "@mui/icons-material";
import { IconButton } from "@mui/material";
import React from "react";

const RecentWorkMenuIconBtn = () => {
  return (
    <IconButton
      sx={{ ...IconButtonProperties, bottom: "4px" }}
      onClick={(e) => {
        e.preventDefault();
      }}
    >
      <MoreVertRounded sx={IconProperties} />
    </IconButton>
  );
};

export default RecentWorkMenuIconBtn;
