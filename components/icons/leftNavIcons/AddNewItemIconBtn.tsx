"use client";

import {
  IconButtonPropertiesLeftNav,
  IconProperties,
} from "@/utilities/designUtils/IconAndIconButtonDesign";
import { AddRounded } from "@mui/icons-material";
import { IconButton, Tooltip } from "@mui/material";

const AddNewItemIconBtn = () => {
  // implement it using zustand for the below state

  return (
    <Tooltip
      title={"Create new todo"}
      arrow
      placement="right"
      enterDelay={1000}
    >
      <IconButton sx={IconButtonPropertiesLeftNav}>
        <AddRounded sx={IconProperties} className="dark:text-white" />
      </IconButton>
    </Tooltip>
  );
};

export default AddNewItemIconBtn;
