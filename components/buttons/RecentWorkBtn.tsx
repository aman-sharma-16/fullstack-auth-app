import { frontendRoutePath } from "@/constants/routeConst/frontendRoutes";
import Image from "next/image";
import Link from "next/link";
import thumbnail from "@/public/images/20230913.jpg";
import { Avatar, AvatarGroup } from "@mui/material";
import RecentWorkMenuIconBtn from "../icons/RecentWorkMenuIconBtn";

const arr = [1, 2, 3, 4, 5, 6];

const RecentWorkBtn = ({ title }: { title: string }) => {
  return (
    <Link
      href={frontendRoutePath.mainApp.dashboard}
      className="h-28 w-36 relative rounded-lg mr-4 md:mr-5 flex-shrink-0 top-7 md:h-44 md:w-56"
    >
      <div className="relative w-full h-[4.375rem] md:h-[6.4rem] rounded-t-[inherit]">
        <Image
          src={thumbnail.src}
          fill
          alt="thumbnail_image"
          className="rounded-[inherit]"
        />
      </div>
      <div className="absolute h-14 rounded-t-[inherit] bg-gradient-to-b from-white/80 via-white/60 to-white/5 shadow-xl top-0 flex justify-between items-start pt-2 w-full pl-2">
        <AvatarGroup
          max={3}
          sx={{
            "& .MuiAvatar-root": {
              width: "24px",
              height: "24px",
              fontSize: "0.72rem",
              borderColor: "rgba(0,0,0,0.6)",
            },
          }}
          spacing={7}
          className="shadow-xl"
        >
          {arr.map((item) => (
            <Avatar
              key={item}
              sx={{
                width: "24px",
                height: "24px",
              }}
            >
              A
            </Avatar>
          ))}
        </AvatarGroup>
        <RecentWorkMenuIconBtn />
      </div>
      <p className="bg-white/40 w-full h-10 md:h-[44px] rounded-b-[inherit] text-[0.85rem] md:text-[0.9rem] truncate text-center p-2 font-semibold">
        {title}
      </p>
    </Link>
  );
};

export default RecentWorkBtn;
