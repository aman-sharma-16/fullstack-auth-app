import {
  authIconButtonDesign,
  authIconDesign,
} from "@/utilities/designUtils/ThirdPartyAuthIconsDesign";
import InstagramIcon from "@mui/icons-material/Instagram";
import { IconButton } from "@mui/material";

const InstagramIconBtnLogin = () => {
  return (
    <IconButton style={authIconButtonDesign}>
      <InstagramIcon sx={authIconDesign} />
    </IconButton>
  );
};

export default InstagramIconBtnLogin;
