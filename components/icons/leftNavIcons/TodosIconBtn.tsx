"use client";

import { frontendRoutePath } from "@/constants/routeConst/frontendRoutes";
import {
  IconButtonPropertiesLeftNav,
  IconProperties,
  MobileViewIconButtonProperties,
  MobileViewIconProperties,
} from "@/utilities/designUtils/IconAndIconButtonDesign";
import { AppsOutlined } from "@mui/icons-material";
import AppsRoundedIcon from "@mui/icons-material/AppsRounded";
import { IconButton, Tooltip } from "@mui/material";
import Link from "next/link";
import { Dispatch, SetStateAction } from "react";

const TodosIconBtn = ({
  mobileView,
  active,
  setActive,
}: {
  mobileView: boolean;
  active?: number;
  setActive?: Dispatch<SetStateAction<number>>;
}) => {
  return (
    <Tooltip title={"Todos"} arrow placement="right" enterDelay={1000}>
      <Link href={frontendRoutePath.mainApp.dashboard}>
        <IconButton
          sx={
            mobileView
              ? MobileViewIconButtonProperties
              : IconButtonPropertiesLeftNav
          }
          onClick={() => {
            setActive?.(1);
          }}
        >
          {active === 1 ? (
            <AppsRoundedIcon
              sx={mobileView ? MobileViewIconProperties : IconProperties}
              className={`${mobileView ? "text-white/70" : "text-black"}`}
            />
          ) : (
            // search for appropriate icons
            <AppsOutlined
              sx={mobileView ? MobileViewIconProperties : IconProperties}
              className={`${mobileView ? "text-white/70" : "text-black"}`}
            />
          )}
        </IconButton>
      </Link>
    </Tooltip>
  );
};

export default TodosIconBtn;
