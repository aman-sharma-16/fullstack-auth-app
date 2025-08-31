import { Toast, ToasterToast } from "@/components/ui/use-toast";
import { frontendRoutePath } from "@/constants/routeConst/frontendRoutes";
import { AppRouterInstance } from "next/dist/shared/lib/app-router-context.shared-runtime";

// Used it for otpVerifyAction and otpVerifyResetPasswordAction
export const OTPVerifyForgotPasswordToastSuccess = (
  message: string,
  toast: ({ ...props }: Toast) => {
    id: string;
    dismiss: () => void;
    update: (props: ToasterToast) => void;
  },
  router: AppRouterInstance
) => {
  toast({
    variant: "default",
    title: "Yah !",
    description: message,
    duration: 4000,
    style: {
      backgroundColor: "green",
      color: "white",
    },
  });
  // Redirecting to the app
  const timeOutTodo = setTimeout(() => {
    router.replace(frontendRoutePath.user.forgotPassword.resetPassword);
    clearInterval(timeOutTodo);
  }, 2000);
};
