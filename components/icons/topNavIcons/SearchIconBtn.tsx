"use client";

import {
  IconButtonProperties,
  IconProperties,
  MobileViewIconButtonProperties,
  MobileViewIconProperties,
} from "@/utilities/designUtils/IconAndIconButtonDesign";
import { IconButton } from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import { Dispatch, SetStateAction } from "react";
import { SearchTwoTone } from "@mui/icons-material";
import Link from "next/link";
import { frontendRoutePath } from "@/constants/routeConst/frontendRoutes";

const SearchIconBtn = ({
  mobileView,
  active,
  setActive,
}: {
  mobileView: boolean;
  active: number;
  setActive: Dispatch<SetStateAction<number>>;
}) => {
  return (
    <Link href={frontendRoutePath.mainApp.search}>
      <IconButton
        sx={mobileView ? MobileViewIconButtonProperties : IconButtonProperties}
        onClick={() => {
          setActive(2);
        }}
      >
        {active === 2 ? (
          // Search for appropriate icons on select
          <SearchTwoTone
            sx={mobileView ? MobileViewIconProperties : IconProperties}
            className={`${mobileView ? "text-white/70" : "text-black"}`}
          />
        ) : (
          <SearchIcon
            sx={mobileView ? MobileViewIconProperties : IconProperties}
            className={`${mobileView ? "text-white/70" : "text-black"}`}
          />
        )}
      </IconButton>
    </Link>
  );
};

export default SearchIconBtn;
