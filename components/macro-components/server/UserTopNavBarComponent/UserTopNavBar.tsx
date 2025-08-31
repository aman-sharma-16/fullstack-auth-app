import "./UserTopNavBar.css";
import LightAndDarkModeIconBtn from "@/components/icons/topNavIcons/LightAndDarkModeIconBtn";
import NotificationIconBtn from "@/components/icons/topNavIcons/NotificationIconBtn";
import logo from "@/public/assets/app-logo-black.svg";
import Image from "next/image";
import SettingSheet from "@/components/sheet/SlidingRightNav";
import FullScreenIconBtn from "@/components/icons/topNavIcons/FullScreenIconBtn";
import { Logout } from "@mui/icons-material";
import { IconProperties } from "@/utilities/designUtils/IconAndIconButtonDesign";
import { loginAction } from "@/actions/loginAction";
import LogoutIconBtn from "@/components/icons/leftNavIcons/LogoutIconBtn";

const UserTopNavBar = () => {
  return (
    // Top navigation bar for the todos app and user profile page
    <nav className="fixed w-full top-0 h-[50px] bg-white/30 flex justify-between items-center z-[2] shadow-xl backdrop-blur-[32px] pl-2 dark:text-white">
      {/* Logo and Project name Container */}
      <div
        id="LogoAndProjectNameContainer"
        className="w-[200px] md:w-[448px] flex md:justify-between items-center"
      >
        <div className="size-10 bg-white flex justify-center items-center rounded-full relative shadow-md">
          <Image src={logo.src} alt="plano-image" width={24} height={24} />
        </div>
      </div>

      <div id="topNavRightContainer">
        {/* Rightmost 2 icons buttons*/}
        <div className="flex justify-center items-center h-[inherit] p-4 md:p-12">
          <FullScreenIconBtn />
          <div className="hidden md:block">
            <LightAndDarkModeIconBtn />
            <NotificationIconBtn notificationCount={0} mobileView={false} />
            <LogoutIconBtn />
          </div>
          <div className="block md:hidden h-9 w-8">
            <SettingSheet />
          </div>
        </div>
      </div>
    </nav>
  );
};

export default UserTopNavBar;
