import { Toast, ToasterToast } from "@/components/ui/use-toast";
import { apiMainRoute } from "@/constants/routeConst/frontendRoutes";
import { LogOutToastSuccess } from "@/toasts/logoutToast";
import { ToastDestructive } from "@/toasts/UniversalToast";
import { AppRouterInstance } from "next/dist/shared/lib/app-router-context.shared-runtime";
import { Dispatch, SetStateAction } from "react";

type resultProps = {
  success: boolean;
  message: string;
};

export const logoutAction = async (
  router: AppRouterInstance,
  toast: ({ ...props }: Toast) => {
    id: string;
    dismiss: () => void;
    update: (props: ToasterToast) => void;
  },
  setButtonDisable: Dispatch<SetStateAction<boolean>>
) => {
  const timeOutBtn = setTimeout(() => {
    setButtonDisable(false);
    clearTimeout(timeOutBtn);
  }, 6000);
  setButtonDisable(true);

  try {
    // Api calling
    const ApiResponse = await fetch(`${apiMainRoute}/auth/logout`, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
      },
    });

    const result: resultProps = await ApiResponse.json();

    if (!result.success) {
      ToastDestructive(result.message, toast);
      return;
    }

    // User logged out successfully
    LogOutToastSuccess(result.message, toast, router);
  } catch (error: any) {
    // Toast for server error
    ToastDestructive(error.message, toast);
  }
};
