import { Button } from "@mui/material";
import { Dispatch, SetStateAction } from "react";

type ProjectListBtnProps = {
  showPrivateList: boolean;
  setShowPrivateList: Dispatch<SetStateAction<boolean>>;
};

const ProjectListBtn = ({
  showPrivateList,
  setShowPrivateList,
}: ProjectListBtnProps) => {
  return (
    <Button
      onClick={() => {
        setShowPrivateList(!showPrivateList);
      }}
      variant="text"
      style={{
        color: "black",
        marginTop: "6px",
        marginBottom: "18px",
        left: "-4px",
        width: "128px",
        border: "1.5px solid black",
        height: "24px",
        letterSpacing: "1.5px",
        marginInlineStart: "8px",
        textTransform: "capitalize",
      }}
    >
      {showPrivateList ? "Private" : "Public"}
    </Button>
  );
};

export default ProjectListBtn;
