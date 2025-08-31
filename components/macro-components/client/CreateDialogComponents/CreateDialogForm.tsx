"use client";

import SubmitBtn from "@/components/buttons/CreateDialog/SubmitBtn";
import {
  Form,
  FormItem,
  FormLabel,
  FormControl,
  FormDescription,
  FormMessage,
  FormField,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { frontendRoutePath } from "@/constants/routeConst/frontendRoutes";
import {
  projectNameSchema,
  titleSchema,
} from "@/zodValidationSchemas/postSchema";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";

const formSchema = z.object({
  projectName: projectNameSchema,
  title: titleSchema,
});

const CreateDialogForm = () => {
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    mode: "onChange",
    defaultValues: {
      projectName: "",
      title: "",
    },
  });

  const router = useRouter();
  const [buttonDisable, setButtonDisable] = useState(false);
  const onSubmit = (data: z.infer<typeof formSchema>) => {
    if (!form.formState.errors.root) {
      setButtonDisable(true);
      router.replace(
        `${frontendRoutePath.mainApp.createNew}?projectName=${data.projectName}&title=${data.title}`
      );
      console.log(data);
    }
  };

  return (
    <Form {...form}>
      <form
        onSubmit={form.handleSubmit(onSubmit)}
        className="mt-[-24px] md:mt-[-32px] relative"
      >
        <FormField
          control={form.control}
          name="projectName"
          render={({ field }) => (
            <FormItem className="mt-3 md:h-[6.5rem] h-[5rem]">
              <FormLabel className="font-semibold tracking-wider">
                Project Name
              </FormLabel>
              <FormControl>
                <>
                  <Input
                    type="text"
                    {...form.register("projectName")}
                    className="border-black tracking-wider h-7 md:h-9"
                  />
                  {form.formState.errors.projectName ? (
                    <div className="text-red-500 font-semibold text-[0.75rem] md:text-[0.9rem] pl-2">
                      {form.formState.errors.projectName.message}
                    </div>
                  ) : null}
                </>
              </FormControl>
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="title"
          render={({ field }) => (
            <FormItem className="mt-3 md:h-[6.5rem] h-[5rem]">
              <FormLabel className="font-semibold tracking-wider">
                Title
              </FormLabel>
              <FormControl>
                <>
                  <Input
                    type="text"
                    {...form.register("title")}
                    className="border-black tracking-wider h-7 md:h-9"
                  />
                  {form.formState.errors.title ? (
                    <div className="text-red-500 font-semibold text-[0.75rem] md:text-[0.9rem] pl-2">
                      {form.formState.errors.title.message}
                    </div>
                  ) : null}
                </>
              </FormControl>
            </FormItem>
          )}
        />
        <SubmitBtn buttonDisable={buttonDisable} />
      </form>
    </Form>
  );
};

export default CreateDialogForm;
