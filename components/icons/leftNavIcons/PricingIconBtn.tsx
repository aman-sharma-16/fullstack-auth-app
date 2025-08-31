"use client";

import {
  IconButtonPropertiesLeftNav,
  IconProperties,
} from "@/utilities/designUtils/IconAndIconButtonDesign";
import AttachMoneyRoundedIcon from "@mui/icons-material/AttachMoneyRounded";
import { IconButton, Tooltip } from "@mui/material";
import Link from "next/link";

const PricingIconBtn = () => {
  return (
    <Tooltip title={"Pricing"} arrow placement="right" enterDelay={1000}>
      <Link href={"/user/pricing"}>
        <IconButton sx={IconButtonPropertiesLeftNav}>
          <AttachMoneyRoundedIcon
            sx={IconProperties}
            className="dark:text-white"
          />
        </IconButton>
      </Link>
    </Tooltip>
  );
};

export default PricingIconBtn;
