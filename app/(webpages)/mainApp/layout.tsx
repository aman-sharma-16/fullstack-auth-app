import MobileBottomNav from "@/components/macro-components/client/MobileBottomNav";
import UserLeftNavBar from "@/components/macro-components/server/UserLeftNavBarComponent/UserLeftNavBar";
import UserTopNavBar from "@/components/macro-components/server/UserTopNavBarComponent/UserTopNavBar";
import { ReactNode } from "react";

const MainAppLayout = ({ children }: { children: Readonly<ReactNode> }) => {
  return (
    <>
      <UserTopNavBar />
      <UserLeftNavBar />
      <div className="md:w-[calc(100dvw-52px)] h-[calc(100dvh-54px)] md:left-[56px] top-[50px] relative overflow-y-scroll">
        {children}
      </div>
      <MobileBottomNav />
    </>
  );
};

export default MainAppLayout;
