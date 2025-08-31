import { Toast, ToasterToast } from "@/components/ui/use-toast";
import { apiMainRoute } from "@/constants/routeConst/frontendRoutes";
import { ToastDestructive } from "@/toasts/UniversalToast";
import { OTPVerifyToastSuccess } from "@/toasts/otpVerifyToast";
import { verificationCodeSchema } from "@/zodValidationSchemas/userVerifySchema";
import { AppRouterInstance } from "next/dist/shared/lib/app-router-context.shared-runtime";
import { Dispatch, SetStateAction } from "react";
import { z, ZodIssue } from "zod";

type resultProps = {
  success: boolean;
  message: string | ZodIssue[];
};

export const verifyAction = async (
  data: z.infer<typeof verificationCodeSchema>,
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
    const validatedCode = verificationCodeSchema.safeParse(data);
    if (!validatedCode.success) {
      // Toast for user validation failure
      const errors = "Expected OTP , received null";
      ToastDestructive(errors, toast);
      return;
    }

    // Api calling
    const ApiResponse = await fetch(`${apiMainRoute}/auth/otpVerify`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(validatedCode.data),
    });

    const result: resultProps = await ApiResponse.json();

    if (!result.success) {
      ToastDestructive(result.message, toast);
      return;
    }

    // Welcoming the user
    OTPVerifyToastSuccess("User verified successfully", toast, router);
  } catch (error: any) {
    // Toast for server error
    ToastDestructive(error.message, toast);
  }
};
