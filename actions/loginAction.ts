import { Toast, ToasterToast } from "@/components/ui/use-toast";
import { userFetchDataSchema } from "@/zodValidationSchemas/userFetchSchema";
import { loginSchema } from "@/zodValidationSchemas/userLoginSchema";
import { AppRouterInstance } from "next/dist/shared/lib/app-router-context.shared-runtime";
import { z, ZodIssue } from "zod";
import { LoginToastSuccess, LoginToastVerify } from "../toasts/loginToast";
import { ToastDestructive } from "@/toasts/UniversalToast";
import { apiMainRoute } from "@/constants/routeConst/frontendRoutes";
import { Dispatch, SetStateAction } from "react";

type resultProps = {
  success: boolean;
  message: string | ZodIssue[];
  verified?: boolean;
  payload?: z.infer<typeof userFetchDataSchema>;
};

export const loginAction = async (
  data: z.infer<typeof loginSchema>,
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
    const validatedUser = loginSchema.safeParse(data);
    if (!validatedUser.success) {
      // Toast for user validation failure
      const errors = validatedUser.error.issues;
      ToastDestructive(errors, toast);
      return;
    }

    // Api calling
    const ApiResponse = await fetch(`${apiMainRoute}/auth/login`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(validatedUser.data),
    });

    const result: resultProps = await ApiResponse.json();

    if (!result.success) {
      if (result.verified === false) {
        LoginToastVerify(toast, result.message as string, router);
        return;
      }
      ToastDestructive(result.message, toast);
      return;
    }

    // Welcoming the user
    LoginToastSuccess(result.payload?.username || "", toast, router);
  } catch (error: any) {
    // Toast for server error
    ToastDestructive(error.message, toast);
  }
};
