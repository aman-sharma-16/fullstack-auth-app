import {
  Sheet,
  SheetTrigger,
  SheetContent,
  SheetHeader,
  SheetFooter,
} from "../ui/sheet";
import Link from "next/link";
import { frontendRoutePath } from "@/constants/routeConst/frontendRoutes";
import { homeNavLinkEnum } from "@/constants/enums/homeNavLinks";
import LogoutBtn from "../buttons/LogoutBtn";
import { DialogDescription, DialogTitle } from "@radix-ui/react-dialog";
import SlidingMenuIconBtn from "../icons/sheets/SlidingMenuIconBtn";
const SlidingRightNav = () => {
  return (
    <Sheet>
      <SheetTrigger asChild>
        <SlidingMenuIconBtn />
      </SheetTrigger>
      <SheetContent className="bg-gradient-to-br from-cyan-600 via-green-600 to-cyan-800  backdrop-blur-sm p-2 md:hidden">
        <SheetHeader className="flex justify-center rounded-lg pl-3 bg-white/60 dark:bg-gray-700 h-14 shadow-sm">
          <div className="font-bold text-[0.9rempx] lg:text-[1rem] text-start">
            <DialogTitle>Menu</DialogTitle>
          </div>
          <div className="text-black dark:text-white text-[0.8rem] lg:text-[0.9rem] font-semibold text-start">
            <DialogDescription>Welcome to api dev</DialogDescription>
          </div>
        </SheetHeader>
        <div className="overflow-y-scroll overflow-x-hidden relative my-2 h-[calc(100%-112px)] pt-3">
          {homeNavLinkEnum.map((text, index) => (
            <Link
              key={index}
              href={
                frontendRoutePath.homeNavLinks[
                  text as keyof typeof frontendRoutePath.homeNavLinks
                ]
              }
              style={{
                fontSize: "0.88rem",
              }}
              className="tracking-widest dark:text-white dark:before:bg-white font-semibold w-full bg-white/60 h-9 flex items-center hover:bg-white/90 transition ease-in-out delay-100 duration-200 rounded-md pl-3 my-1"
            >
              {text}
            </Link>
          ))}
        </div>

        <LogoutBtn />
      </SheetContent>
    </Sheet>
  );
};

export default SlidingRightNav;
