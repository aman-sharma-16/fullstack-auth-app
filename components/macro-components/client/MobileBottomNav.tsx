"use client";

import HomeIconBtn from "@/components/icons/leftNavIcons/HomeIconBtn";
import TodosIconBtn from "@/components/icons/leftNavIcons/TodosIconBtn";
import UserProfileIconBtn from "@/components/icons/leftNavIcons/UserProfileIconBtn";
import NotificationIconBtn from "@/components/icons/topNavIcons/NotificationIconBtn";
import SearchIconBtn from "@/components/icons/topNavIcons/SearchIconBtn";
import { useState } from "react";

const MobileBottomNav = () => {
  const [showFilledIcon, setShowFilledIcon] = useState(0);
  return (
    <div className="fixed md:hidden w-full bottom-0 h-[50px] bg-[#353535] backdrop-blur-[32px] z-[2] pl-2 dark:text-white flex justify-evenly items-center">
      <HomeIconBtn
        mobileView
        active={showFilledIcon}
        setActive={setShowFilledIcon}
      />
      <TodosIconBtn
        mobileView
        active={showFilledIcon}
        setActive={setShowFilledIcon}
      />
      <SearchIconBtn
        mobileView
        active={showFilledIcon}
        setActive={setShowFilledIcon}
      />
      <NotificationIconBtn
        notificationCount={0}
        mobileView
        active={showFilledIcon}
        setActive={setShowFilledIcon}
      />
      <UserProfileIconBtn
        mobileView
        active={showFilledIcon}
        setActive={setShowFilledIcon}
      />
    </div>
  );
};

export default MobileBottomNav;
