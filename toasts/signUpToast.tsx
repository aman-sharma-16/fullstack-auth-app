"use client";

import { Toast, ToasterToast } from "@/components/ui/use-toast";
import { frontendRoutePath } from "@/constants/routeConst/frontendRoutes";
import { AppRouterInstance } from "next/dist/shared/lib/app-router-context.shared-runtime";

export const SignUpToastSuccess = (
  username: string,
  toast: ({ ...props }: Toast) => {
    id: string;
    dismiss: () => void;
    update: (props: ToasterToast) => void;
  },
  router: AppRouterInstance
) => {
  toast({
    variant: "default",
    title: "Sign up successful",
    description: `Welcome ${username}.  Kindly verify your account.`,
    duration : 4000,
    style: {
      backgroundColor: "green",
      color: "white",
    },
  });

  // Redirecting to the app
  const timeOutVerify = setTimeout(() => {
    router.replace(frontendRoutePath.user.verify);
    clearInterval(timeOutVerify);
  }, 2000);
};
