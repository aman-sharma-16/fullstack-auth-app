"use client";

import { useEffect, useState } from "react";
import { LightModeRounded, DarkModeRounded } from "@mui/icons-material";
import {
  IconProperties,
  IconButtonProperties,
} from "@/utilities/designUtils/IconAndIconButtonDesign";
import { IconButton } from "@mui/material";

const LightAndDarkModeIconBtn = () => {
  const [darkMode, setDarkMode] = useState(false);
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [darkMode]);

  return (
    <IconButton
      sx={IconButtonProperties}
      onClick={() => {
        setDarkMode(!darkMode);
      }}
    >
      {darkMode ? (
        <DarkModeRounded
          sx={{
            width: "18px",
            height: "18px",
          }}
          className="dark:text-white"
        />
      ) : (
        <LightModeRounded
          sx={{
            width: "18px",
            height: "18px",
          }}
          className="dark:text-white"
        />
      )}
    </IconButton>
  );
};

export default LightAndDarkModeIconBtn;
