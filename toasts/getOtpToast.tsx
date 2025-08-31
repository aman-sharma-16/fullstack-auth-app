import { Toast, ToasterToast } from "@/components/ui/use-toast";

export const GetOtpToastSuccess = (
  message: string,
  toast: ({ ...props }: Toast) => {
    id: string;
    dismiss: () => void;
    update: (props: ToasterToast) => void;
  }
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
};
