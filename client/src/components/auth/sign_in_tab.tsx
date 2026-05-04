import { Controller, useForm } from "react-hook-form";
import PasswordInput from "../inputs/password_input";
import { Button } from "../ui/button";
import { DialogFooter } from "../ui/dialog";
import { Field, FieldError, FieldLabel } from "../ui/field";
import { Input } from "../ui/input";
import { Separator } from "../ui/separator";
import { TabsContent } from "../ui/tabs";
import * as z from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useAuth, useLogin } from "@/hooks/use_auth";
import { useState } from "react";
import toast from "react-hot-toast";
import { useTranslation } from "react-i18next";
import { useQueryClient } from "@tanstack/react-query";
import { useNavigate } from "react-router";

const LoginSchema = z.object({
  email: z.email({ error: "Provide an email" }),
  password: z.string({}),
});
export type LoginFormData = z.infer<typeof LoginSchema>;

const SignInTab = () => {
  const { t } = useTranslation();
  const queryClient = useQueryClient();
  const navigate = useNavigate();

  const { mutate: login, isPending } = useLogin();
  // const { logIn } = useAuth();
  const [loading, setLoading] = useState(false);
  const { control, handleSubmit } = useForm({
    resolver: zodResolver(LoginSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  const onSubmit = async (data: LoginFormData) => {
    login(
      { ...data },
      {
        onSuccess: (data) => {
          queryClient.invalidateQueries({ queryKey: ["me"] });
          navigate(data.target);
        },
      },
    );
    // try {
    //   const response = await login({ ...data });

    //   await queryClient.invalidateQueries({ queryKey: ["auth_me"] });
    //   navigate(response.target);
    // } catch (err) {
    //   console.log(err);
    // }
    // setLoading(true);
    // try {
    //   await logIn(data);
    // } catch (err) {
    //   toast.error("Something went wrong");
    // } finally {
    //   setLoading(false);
    // }
  };

  return (
    <TabsContent value="sign-in">
      <form
        id="sign-in-form"
        className="my-5 flex flex-col items-start space-y-5"
        onSubmit={handleSubmit(onSubmit)}
      >
        <Controller
          control={control}
          name="email"
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <FieldLabel htmlFor="email-input">
                {t("auth.form.email.field")}
              </FieldLabel>
              <Input
                {...field}
                id="email-input"
                type="text"
                placeholder={t("auth.form.email.placeholder")}
              />
              {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
            </Field>
          )}
        />
        <Controller
          control={control}
          name="password"
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <FieldLabel htmlFor="password-input">
                {t("auth.form.password.field")}
              </FieldLabel>
              <PasswordInput
                {...field}
                id="password-input"
                placeholder={t("auth.form.password.placeholder")}
              />
              {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
            </Field>
          )}
        />
      </form>
      <Separator />
      <DialogFooter className="mt-5 sm:justify-start">
        <Button
          form="sign-in-form"
          className="w-full"
          disabled={loading || isPending}
          type="submit"
        >
          {t("auth.form.sign_in_cta")}
        </Button>
      </DialogFooter>
    </TabsContent>
  );
};

export default SignInTab;
