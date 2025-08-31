import { Toast, ToasterToast } from "@/components/ui/use-toast";
import { apiMainRoute } from "@/constants/routeConst/frontendRoutes";
import { ToastDestructive } from "@/toasts/UniversalToast";
import { GetOtpToastSuccess } from "@/toasts/getOtpToast";
import { Dispatch, SetStateAction } from "react";
import { ZodIssue } from "zod";

type resultProps = {
  success: boolean;
  message: string | ZodIssue[];
  verificationCode?: string; // TODO : remove when email agent is implemented
};

export const getOtpAction = async (
  toast: ({ ...props }: Toast) => {
    id: string;
    dismiss: () => void;
    update: (props: ToasterToast) => void;
  },
  setButtonDisable?: Dispatch<SetStateAction<boolean>>,
  setMountTimer?: Dispatch<SetStateAction<boolean>>
) => {
  const timeOutBtn = setTimeout(
    () => {
      setButtonDisable?.(false);
      clearTimeout(timeOutBtn);
    },
    2 * 60 * 1000
  );
  setButtonDisable?.(true);
  try {
    // Api calling
    const ApiResponse = await fetch(`${apiMainRoute}/auth/otpVerify`, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
      },
    });

    const result: resultProps = await ApiResponse.json();

    if (!result.success) {
      const timeOutBtn = setTimeout(() => {
        setButtonDisable?.(false);
        clearTimeout(timeOutBtn);
      }, 6000);
      ToastDestructive(result.message, toast);
      return;
    }

    const timeOutBtn = setTimeout(
      () => {
        setMountTimer?.(false);
        clearTimeout(timeOutBtn);
      },
      2 * 60 * 1000
    );
    setMountTimer?.(true);

    // Welcoming the user
    GetOtpToastSuccess(result.verificationCode || "", toast);
  } catch (error: any) {
    // Toast for server error
    ToastDestructive(error.message, toast);
  }
};
