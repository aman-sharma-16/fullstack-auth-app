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
import customBreakpoints from "@/constants/screenBreakpoints";
import { Button } from "@mui/material";
import CreateDialogForm from "./CreateDialogForm";

const CreateDialogBox = () => {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button
          className="md:w-56 lg:w-64 md:h-36 shadow-sm rounded-lg"
          style={{
            border: "2px solid black",
            color: "black",
            position: "relative",
            transition: "all",
            transitionDelay: "100ms",
            transitionDuration: "300ms",
            marginBlock: "8px",
            justifyContent: "center",
            alignItems: "center",
            flexDirection: "column",
          }}
          sx={{
            display: "none",
            backgroundColor: "rgba(255,255,255,0.1)",
            "&:hover": {
              backgroundColor: "rgba(255,255,255,0.6)",
              scale: "1.05",
            },
            [customBreakpoints.md]: { display: "flex" },
          }}
        >
          <span
            style={{
              fontSize: "2.5rem",
            }}
          >
            +
          </span>
          <span
            style={{
              fontSize: "0.75rem",
              textTransform: "none",
              top: "-16px",
              position: "relative",
            }}
            className="font-bold tracking-[1.5px]"
          >
            Create new
          </span>
        </Button>
      </DialogTrigger>
      <DialogContent className="bg-white/90 h-[25rem]">
        <DialogHeader>
          <DialogTitle className="text-black tracking-wider text-[1rem]">
            Create new work
          </DialogTitle>
          <DialogDescription className="text-black text-[0.8rem]">
            Enter the project name and title to proceed
          </DialogDescription>
        </DialogHeader>
        <div className="h-[14rem] relative">
          <CreateDialogForm />
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default CreateDialogBox;
