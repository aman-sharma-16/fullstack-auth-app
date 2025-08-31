"use client";

import { frontendRoutePath } from "@/constants/routeConst/frontendRoutes";
import {
  IconButtonPropertiesLeftNav,
  IconProperties,
  MobileViewIconButtonProperties,
  MobileViewIconProperties,
} from "@/utilities/designUtils/IconAndIconButtonDesign";
import { PersonRounded } from "@mui/icons-material";
import PersonOutlineOutlinedIcon from "@mui/icons-material/PersonOutlineOutlined";
import { IconButton, Tooltip } from "@mui/material";
import Link from "next/link";
import { Dispatch, SetStateAction } from "react";

const UserProfileIconBtn = ({
  mobileView,
  active,
  setActive,
}: {
  mobileView: boolean;
  active?: number;
  setActive?: Dispatch<SetStateAction<number>>;
}) => {
  return (
    <Tooltip title={"User Profile"} arrow placement="right" enterDelay={1000}>
      <Link href={frontendRoutePath.mainApp.userProfile}>
        <IconButton
          sx={
            mobileView
              ? MobileViewIconButtonProperties
              : IconButtonPropertiesLeftNav
          }
          onClick={() => {
            setActive?.(4);
          }}
        >
          {active === 4 ? (
            <PersonRounded
              sx={mobileView ? MobileViewIconProperties : IconProperties}
              className={`${mobileView ? "text-white/70" : "text-black"}`}
            />
          ) : (
            <PersonOutlineOutlinedIcon
              sx={mobileView ? MobileViewIconProperties : IconProperties}
              className={`${mobileView ? "text-white/70" : "text-black"}`}
            />
          )}
        </IconButton>
      </Link>
    </Tooltip>
  );
};

export default UserProfileIconBtn;
