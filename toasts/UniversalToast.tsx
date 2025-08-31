import { Toast, ToasterToast } from "@/components/ui/use-toast";
import { ZodIssue } from "zod";

export const ToastDestructive = (
  errors: string | ZodIssue[] ,
  toast: ({ ...props }: Toast) => {
    id: string;
    dismiss: () => void;
    update: (props: ToasterToast) => void;
  }
) => {
  if (typeof errors === "string") {
    toast({
      variant: "destructive",
      title: "Oops !",
      description: errors,
    });
  } else {
    errors.map((error, index) => {
      const errorTitle = `${error.path.toString()} error`;
      toast({
        variant: "destructive",
        title: errorTitle.charAt(0).toUpperCase() + errorTitle.slice(1),
        description: error.message,
        style: {
          marginBlock: "8px",
        },
      });
    });
  }
};
