import "./UserLeftNavBar.css";
import HomeIconBtn from "@/components/icons/leftNavIcons/HomeIconBtn";
import UserProfileIconBtn from "@/components/icons/leftNavIcons/UserProfileIconBtn";
import PricingIconBtn from "@/components/icons/leftNavIcons/PricingIconBtn";
import TodosIconBtn from "@/components/icons/leftNavIcons/TodosIconBtn";

const UserLeftNavBar = () => {
  return (
    <nav className="hidden left-0 top-[52px] fixed w-[52px] h-[calc(100%-54px)] md:flex md:flex-col md:justify-between z-[3] rounded-[8px] shadow-homeNav backdrop-blur-[32px] bg-white/30 dark:text-white">
      <div id="leftNavTopIconContainer">
        <HomeIconBtn mobileView={false} />
        <TodosIconBtn mobileView={false} />
        <UserProfileIconBtn mobileView={false} />
        <PricingIconBtn />
      </div>
    </nav>
  );
};

export default UserLeftNavBar;
