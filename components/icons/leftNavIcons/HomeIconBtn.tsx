"use client";

import { frontendRoutePath } from "@/constants/routeConst/frontendRoutes";
import {
  IconButtonPropertiesLeftNav,
  IconProperties,
  MobileViewIconButtonProperties,
  MobileViewIconProperties,
} from "@/utilities/designUtils/IconAndIconButtonDesign";
import { HomeOutlined, HomeRounded } from "@mui/icons-material";
import { IconButton, Tooltip } from "@mui/material";
import Link from "next/link";
import { Dispatch, SetStateAction } from "react";

const HomeIconBtn = ({
  mobileView,
  active,
  setActive,
}: {
  mobileView: boolean;
  active?: number;
  setActive?: Dispatch<SetStateAction<number>>;
}) => {
  return (
    <Tooltip title={"Home"} arrow placement="right" enterDelay={1000}>
      <Link href={frontendRoutePath.mainApp.main}>
        <IconButton
          sx={
            mobileView
              ? MobileViewIconButtonProperties
              : IconButtonPropertiesLeftNav
          }
          onClick={() => {
            setActive?.(0);
          }}
        >
          {active === 0 ? (
            <HomeRounded
              sx={mobileView ? MobileViewIconProperties : IconProperties}
              className={`${mobileView ? "text-white/70" : "text-black"}`}
            />
          ) : (
            <HomeOutlined
              sx={mobileView ? MobileViewIconProperties : IconProperties}
              className={`${mobileView ? "text-white/70" : "text-black"}`}
            />
          )}
        </IconButton>
      </Link>
    </Tooltip>
  );
};

export default HomeIconBtn;
