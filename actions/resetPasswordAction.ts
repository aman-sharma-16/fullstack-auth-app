import { Toast, ToasterToast } from "@/components/ui/use-toast";
import { AppRouterInstance } from "next/dist/shared/lib/app-router-context.shared-runtime";
import { z, ZodIssue } from "zod";
import { ToastDestructive } from "@/toasts/UniversalToast";
import { forgetPasswordSchema } from "@/zodValidationSchemas/forgetPasswordSchema";
import { ResetPasswordToastSuccess } from "@/toasts/resetPasswordToast";
import { apiMainRoute, frontendRoutePath } from "@/constants/routeConst/frontendRoutes";
import { Dispatch, SetStateAction } from "react";

type resultProps = {
  success: boolean;
  message: string | ZodIssue[];
};

export const resetPasswordAction = async (
  data: z.infer<typeof forgetPasswordSchema>,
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
    const validatedPassword = forgetPasswordSchema.safeParse(data);
    if (!validatedPassword.success) {
      // Toast for user validation failure
      const errors = validatedPassword.error.issues;
      ToastDestructive(errors, toast);
      return;
    }

    if (
      validatedPassword.data.newPassword !==
      validatedPassword.data.confirmPassword
    ) {
      ToastDestructive("Confirm password must be same as above one", toast);
      return;
    }

    // Api calling
    const ApiResponse = await fetch(
      `${apiMainRoute}/auth/forgotPassword/setNewPassword`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(validatedPassword.data),
      }
    );

    const result: resultProps = await ApiResponse.json();

    if (!result.success) {
      router.replace(frontendRoutePath.user.forgotPassword.validate);
      ToastDestructive(result.message, toast);
      return;
    }

    // Welcoming the user
    ResetPasswordToastSuccess((result.message as string) || "", toast, router);
  } catch (error: any) {
    // Toast for server error
    ToastDestructive(error.message, toast);
  }
};
