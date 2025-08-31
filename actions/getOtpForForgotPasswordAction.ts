import { Toast, ToasterToast } from "@/components/ui/use-toast";
import { apiMainRoute } from "@/constants/routeConst/frontendRoutes";
import { ToastDestructive } from "@/toasts/UniversalToast";
import { GetOtpForForgotPasswordToastSuccess } from "@/toasts/getOtpForForgotPasswordToast";
import { userEmailSchema } from "@/zodValidationSchemas/userSignUpSchema";
import { AppRouterInstance } from "next/dist/shared/lib/app-router-context.shared-runtime";
import { Dispatch, SetStateAction } from "react";
import { z, ZodIssue } from "zod";

type resultProps = {
  success: boolean;
  message: string | ZodIssue[];
  verificationCode?: string; // TODO : remove when email agent is implemented
};

export const getOtpForForgotPasswordAction = async (
  data: z.infer<typeof userEmailSchema>,
  toast: ({ ...props }: Toast) => {
    id: string;
    dismiss: () => void;
    update: (props: ToasterToast) => void;
  },
  router: AppRouterInstance,
  setButtonDisable: Dispatch<SetStateAction<boolean>>,
  setMountTimer?: Dispatch<SetStateAction<boolean>>
) => {
  const timeOutBtn = setTimeout(
    () => {
      setButtonDisable(false);
      clearTimeout(timeOutBtn);
    },
    2 * 60 * 1000
  );
  setButtonDisable(true);
  try {
    const validatedEmail = userEmailSchema.safeParse(data);
    if (!validatedEmail.success) {
      // Toast for user validation failure
      const errors = "Invalid email id";
      ToastDestructive(errors, toast);
      return;
    }

    // Storing the email for resend operation
    localStorage.setItem("email", validatedEmail.data);

    // Api calling
    const ApiResponse = await fetch(
      `${apiMainRoute}/auth/forgotPassword/generateAuthOtp`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email: validatedEmail.data }),
      }
    );

    const result: resultProps = await ApiResponse.json();

    if (!result.success) {
      const timeOutBtn = setTimeout(() => {
        setButtonDisable?.(false);
        clearTimeout(timeOutBtn);
      }, 6000);
      ToastDestructive(result.message, toast);
      return;
    }

    const timeOutMount = setTimeout(
      () => {
        setMountTimer?.(false);
        clearTimeout(timeOutMount);
      },
      2 * 60 * 1000
    );
    setMountTimer?.(true);

    // Welcoming the user
    GetOtpForForgotPasswordToastSuccess(
      result.verificationCode || "",
      toast,
      router
    );
  } catch (error: any) {
    // Toast for server error
    ToastDestructive(error.message, toast);
  }
};
