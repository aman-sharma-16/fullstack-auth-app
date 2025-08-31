"use client";
import { IconProperties } from "@/utilities/designUtils/IconAndIconButtonDesign";
import { NavigateNext } from "@mui/icons-material";
import { Button } from "@mui/material";

const SubmitBtn = ({
  buttonDisable,
}: {
  buttonDisable: boolean;
}) => {
  return (
    <Button
      type="submit"
      variant="contained"
      className="scale-[0.78] md:scale-100 h-[36px] md:h-[30px] flex justify-between items-center px-5 top-2"
      style={{
        width: "140px",
        position: "relative",
        float: "right",
        backgroundColor: "rgba(30,30,30,1)",
        fontSize: "0.85rem",
        paddingTop: "7px",
        borderRadius: "24px",
        textTransform: "capitalize",
        letterSpacing: "2.5px",
        color: `${buttonDisable ? "gray" : "white"}`,
      }}
      endIcon={<NavigateNext sx={IconProperties} />}
    >
      Continue
    </Button>
  );
};

export default SubmitBtn;
