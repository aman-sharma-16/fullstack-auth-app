"use client";
import { getOtpAction } from "@/actions/getOtpAction";
import { ToastAction } from "@/components/ui/toast";
import { Toast, ToasterToast } from "@/components/ui/use-toast";
import { frontendRoutePath } from "@/constants/routeConst/frontendRoutes";
import { AppRouterInstance } from "next/dist/shared/lib/app-router-context.shared-runtime";

export const LoginToastVerify = (
  toast: ({ ...props }: Toast) => {
    id: string;
    dismiss: () => void;
    update: (props: ToasterToast) => void;
  },
  errorMessage: string,
  router: AppRouterInstance
) => {
  toast({
    variant: "destructive",
    title: "Oops !",
    description: errorMessage,
    action: (
      <ToastAction
        altText="Verify your account"
        onClick={async () => {
          await getOtpAction(toast);
          router.push("/user/verify");
        }}
      >
        Verify
      </ToastAction>
    ),
  });
};

export const LoginToastSuccess = (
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
    title: "Login successful",
    description: `Welcome ${username}`,
    duration : 4000,
    style: {
      backgroundColor: "green",
      color: "white",
    },
  });
  // Redirecting to the app
  const timeOutTodo = setTimeout(() => {
    router.replace(frontendRoutePath.mainApp.main);
    clearInterval(timeOutTodo);
  }, 2000);
};
