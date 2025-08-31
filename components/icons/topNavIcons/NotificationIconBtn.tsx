"use client";

import {
  IconButtonProperties,
  IconProperties,
  MobileViewIconButtonProperties,
  MobileViewIconProperties,
} from "@/utilities/designUtils/IconAndIconButtonDesign";
import { Badge, IconButton } from "@mui/material";
import NotificationsNoneOutlinedIcon from "@mui/icons-material/NotificationsNoneOutlined";
import { Dispatch, SetStateAction } from "react";
import {
  NotificationAddRounded,
  NotificationsNoneRounded,
  NotificationsRounded,
} from "@mui/icons-material";
import Link from "next/link";
import { frontendRoutePath } from "@/constants/routeConst/frontendRoutes";

const NotificationIconBtn = ({
  mobileView,
  active,
  setActive,
  notificationCount,
}: {
  mobileView: boolean;
  active?: number;
  setActive?: Dispatch<SetStateAction<number>>;
  notificationCount: number;
}) => {
  return (
    <>
      <Link href={frontendRoutePath.mainApp.notifications}>
        {notificationCount ? (
          <IconButton
            sx={
              mobileView ? MobileViewIconButtonProperties : IconButtonProperties
            }
            onClick={() => {
              setActive?.(3);
            }}
          >
            <Badge
              variant="standard"
              color="primary"
              badgeContent={notificationCount}
              max={10}
              anchorOrigin={{
                vertical: "top",
                horizontal: "right",
              }}
            >
              {active === 3 ? (
                <NotificationsRounded
                  sx={mobileView ? MobileViewIconProperties : IconProperties}
                  className={`${mobileView ? "text-white/70" : "text-black"}`}
                />
              ) : (
                <NotificationsNoneOutlinedIcon
                  sx={mobileView ? MobileViewIconProperties : IconProperties}
                  className={`${mobileView ? "text-white/70" : "text-black"}`}
                />
              )}
            </Badge>
          </IconButton>
        ) : (
          <IconButton
            sx={
              mobileView ? MobileViewIconButtonProperties : IconButtonProperties
            }
            onClick={() => {
              setActive?.(3);
            }}
          >
            {active === 3 ? (
              <NotificationsRounded
                sx={mobileView ? MobileViewIconProperties : IconProperties}
                className={`${mobileView ? "text-white/70" : "text-black"}`}
              />
            ) : (
              <NotificationsNoneOutlinedIcon
                sx={mobileView ? MobileViewIconProperties : IconProperties}
                className={`${mobileView ? "text-white/70" : "text-black"}`}
              />
            )}
          </IconButton>
        )}
      </Link>
    </>
  );
};

export default NotificationIconBtn;
