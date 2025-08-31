import {
  authIconButtonDesign,
  authIconDesign,
} from "@/utilities/designUtils/ThirdPartyAuthIconsDesign";
import InstagramIcon from "@mui/icons-material/Instagram";
import { IconButton } from "@mui/material";

const InstagramIconBtnSignup = () => {
  return (
    <IconButton style={authIconButtonDesign}>
      <InstagramIcon sx={authIconDesign} />
    </IconButton>
  );
};

export default InstagramIconBtnSignup;
