import { Toast, ToasterToast } from "@/components/ui/use-toast";
import { frontendRoutePath } from "@/constants/routeConst/frontendRoutes";
import { AppRouterInstance } from "next/dist/shared/lib/app-router-context.shared-runtime";

export const LogOutToastSuccess = (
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
    title: "Logout successful",
    description: message,
    duration : 4000,
    style: {
      backgroundColor: "green",
      color: "white",
    },
  });
  // Redirecting to the home page
  const timeOutTodo = setTimeout(() => {
    router.replace(frontendRoutePath.homeNavLinks.Home);
    clearInterval(timeOutTodo);
  }, 2000);
};
