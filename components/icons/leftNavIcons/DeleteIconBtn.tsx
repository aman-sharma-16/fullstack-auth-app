"use client";

import { IconButton, Tooltip } from "@mui/material";
import DeleteOutlineRoundedIcon from "@mui/icons-material/DeleteOutlineRounded";
import {
  IconButtonPropertiesLeftNav,
  IconProperties,
} from "@/utilities/designUtils/IconAndIconButtonDesign";

type DeleteIconBtnProps = {
  toolTipTitle: string;
  placement:
    | "bottom-end"
    | "bottom-start"
    | "bottom"
    | "left-end"
    | "left-start"
    | "left"
    | "right-end"
    | "right-start"
    | "right"
    | "top-end"
    | "top-start"
    | "top"
    | undefined;
  parentName?: string;
};

const DeleteIconBtn = ({
  toolTipTitle,
  placement,
  parentName,
}: DeleteIconBtnProps) => {
  return (
    <Tooltip
      title={toolTipTitle}
      arrow
      placement={placement}
      enterDelay={1000}
      leaveDelay={200}
    >
      <IconButton sx={IconButtonPropertiesLeftNav}>
        <DeleteOutlineRoundedIcon
          sx={IconProperties}
          className="dark:text-white"
        />
      </IconButton>
    </Tooltip>
  );
};

export default DeleteIconBtn;
