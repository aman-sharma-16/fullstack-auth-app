"use client";

import { Button } from "@mui/material";

const ProjectStartBtn = () => {
  return (
    <Button
      className="dark:bg-slate-800 tracking-widest text-[0.7rem] w-32 h-[28px] hidden md:block pt-1"
      variant="contained"
      sx={{
        borderRadius: "16px",
        marginInline: "32px",
        textTransform: "none",
      }}
      style={{
        backgroundColor: "black",
      }}
    >
      New project
    </Button>
  );
};

export default ProjectStartBtn;
