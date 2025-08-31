import {
  authIconButtonDesign,
  authIconDesign,
} from "@/utilities/designUtils/ThirdPartyAuthIconsDesign";
import FacebookRoundedIcon from "@mui/icons-material/FacebookRounded";
import { IconButton } from "@mui/material";

const FacebookIconBtnSignup = () => {
  return (
    <IconButton style={authIconButtonDesign}>
      <FacebookRoundedIcon sx={authIconDesign} />
    </IconButton>
  );
};

export default FacebookIconBtnSignup;
