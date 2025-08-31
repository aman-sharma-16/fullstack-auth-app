import Link from "next/link";
import "./HomeNav.css";
import Image from "next/image";
import logo from "@/public/assets/app-logo-black.svg";
import { frontendRoutePath } from "@/constants/routeConst/frontendRoutes";
import { homeNavLinkEnum } from "@/constants/enums/homeNavLinks";
import SlidingMenu from "@/components/sheet/SlidingMenu";

const HomeNav = ({ showLoginBtn }: { showLoginBtn: Boolean }) => {
  return (
    <nav className="fixed w-full top-0 h-[50px] bg-white/30 flex justify-between items-center z-[2] shadow-xl backdrop-blur-[32px] pl-2 md:pr-24 dark:text-white">
      <div className="size-10 bg-white flex justify-center items-center rounded-full relative shadow-md">
        <Image src={logo.src} alt="plano-image" width={24} height={24} />
      </div>
      <div className="hidden md:flex">
        <ul className="list-none relative flex items-center gap-7 mr-6">
          {homeNavLinkEnum.map((text, index) => (
            <li key={index}>
              <Link
                href={
                  frontendRoutePath.homeNavLinks[
                    text as keyof typeof frontendRoutePath.homeNavLinks
                  ]
                }
                className="listStyle dark:text-white dark:before:bg-white"
              >
                {text}
              </Link>
            </li>
          ))}
        </ul>
        {showLoginBtn && (
          <Link
            href={frontendRoutePath.homeNavLinks["Login"]}
            className="loginBtnDesign transition-colors ease-in-out delay-100 duration-200 "
          >
            Login
          </Link>
        )}
      </div>
      <div className="block md:hidden h-9 w-12">
        <SlidingMenu showLoginBtn={showLoginBtn} />
      </div>
    </nav>
  );
};

export default HomeNav;
