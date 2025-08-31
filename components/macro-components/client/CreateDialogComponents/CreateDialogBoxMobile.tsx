"use client";
import {
  Dialog,
  DialogTrigger,
  DialogContent,
  DialogHeader,
  DialogFooter,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";

import CreateDialogForm from "./CreateDialogForm";
import { Fab } from "@mui/material";
import { Add } from "@mui/icons-material";
import customBreakpoints from "@/constants/screenBreakpoints";

const CreateDialogBoxMobile = () => {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Fab
          color="primary"
          aria-label="add"
          style={{
            position: "fixed",
            top: "77dvh",
            right: "40px",
            backgroundColor: "rgba(0,0,0,0.8)",
            zIndex: "1",
          }}
          sx={{
            [customBreakpoints.md]: {
              display: "none",
            },
          }}
        >
          <Add
            sx={{
              width: "32px",
              height: "32px",
            }}
          />
        </Fab>
      </DialogTrigger>
      <DialogContent className="bg-white/90 h-[20rem] w-80 rounded-md top-72">
        <DialogHeader>
          <DialogTitle className="text-black tracking-wider text-[1rem] text-start">
            Create new work
          </DialogTitle>
          <DialogDescription className="text-black text-[0.8rem] text-start">
            Enter the project name and title to proceed
          </DialogDescription>
        </DialogHeader>
        <div className="h-[13rem] relative">
          <CreateDialogForm />
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default CreateDialogBoxMobile;
