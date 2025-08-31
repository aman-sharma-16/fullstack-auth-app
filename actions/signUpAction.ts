import { Toast, ToasterToast } from "@/components/ui/use-toast";
import { SignUpToastSuccess } from "@/toasts/signUpToast";
import { ToastDestructive } from "@/toasts/UniversalToast";
import { userFetchDataSchema } from "@/zodValidationSchemas/userFetchSchema";
import { signUpSchema } from "@/zodValidationSchemas/userSignUpSchema";
import { AppRouterInstance } from "next/dist/shared/lib/app-router-context.shared-runtime";
import { z, ZodIssue } from "zod";
import { getOtpAction } from "./getOtpAction";
import { apiMainRoute } from "@/constants/routeConst/frontendRoutes";
import { Dispatch, SetStateAction } from "react";

type resultProps = {
  success: boolean;
  message: string | ZodIssue[];
  verified?: boolean;
  payload?: z.infer<typeof userFetchDataSchema>;
};

export const signUpAction = async (
  data: z.infer<typeof signUpSchema>,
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
    const validatedUser = signUpSchema.safeParse(data);
    if (!validatedUser.success) {
      // Toast for user validation failure
      const errors = validatedUser.error.issues;
      ToastDestructive(errors, toast);
      return;
    }

    // Api calling
    const ApiResponse = await fetch(`${apiMainRoute}/auth/signup`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(validatedUser.data),
    });

    const result: resultProps = await ApiResponse.json();

    if (!result.success) {
      ToastDestructive(result.message, toast);
      return;
    }

    // Welcoming the user
    SignUpToastSuccess(result.payload?.username || "", toast, router);
    await getOtpAction(toast);
  } catch (error: any) {
    // Toast for server error
    ToastDestructive(error.message, toast);
  }
};
