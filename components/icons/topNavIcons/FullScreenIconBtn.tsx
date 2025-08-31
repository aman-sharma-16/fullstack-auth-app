"use client";

import { IconButton } from "@mui/material";
import { FullscreenExitRounded, FullscreenRounded } from "@mui/icons-material";
import {
  IconButtonProperties,
  IconProperties,
} from "@/utilities/designUtils/IconAndIconButtonDesign";
import { useEffect, useState } from "react";

const FullScreenIconBtn = () => {
  const [fullScreen, setFullScreen] = useState(false);
  // FIXME : Implement the logic for pc
  
  useEffect(() => {
    const handleKeyDown = () => {
      if (fullScreen) {
        setFullScreen(false);
      }
    };

    document.addEventListener("fullscreenchange", handleKeyDown);

    return () => {
      document.removeEventListener("fullscreenchange", handleKeyDown);
    };
  }, []);

  const handleScreenSize = async () => {
    if (fullScreen) {
      document.exitFullscreen();
    } else {
      document.documentElement.requestFullscreen();
    }
    setFullScreen(!fullScreen);
  };

  return (
    <IconButton sx={IconButtonProperties} onClick={handleScreenSize}>
      {fullScreen ? (
        <FullscreenExitRounded sx={IconProperties}/>
      ) : (
        <FullscreenRounded sx={IconProperties} />
      )}
    </IconButton>
  );
};

export default FullScreenIconBtn;
