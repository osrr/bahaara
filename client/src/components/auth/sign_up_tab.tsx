import { Button } from "../ui/button";
import { DialogFooter } from "../ui/dialog";
import {
  Field,
  FieldContent,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSet,
} from "../ui/field";
import { Input } from "../ui/input";
import { Separator } from "../ui/separator";
import { TabsContent } from "../ui/tabs";
import PasswordInput from "../inputs/password_input";
import * as z from "zod";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { Checkbox } from "../ui/checkbox";
import { useAuth, useRegister } from "@/hooks/use_auth";
import toast from "react-hot-toast";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router";
import { useQueryClient } from "@tanstack/react-query";

const RegisterSchema = z
  .object({
    email: z.email({ error: "Provide an email" }),
    password: z
      .string()
      .min(6, { error: "Password should be at least 6 characters" }),
    confirmPassword: z
      .string()
      .min(6, { error: "You must confirm your password" }),
    asEmployer: z.boolean().optional(),
    consent: z.boolean().refine((val) => val === true, {
      error: "You must accept the terms and conditions",
    }),
  })
  .refine((data) => data.password === data.confirmPassword, {
    error: "Passwords must match",
    path: ["confirmPassword"],
  });
export type RegisterFormData = z.infer<typeof RegisterSchema>;

const SignUpTab = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  // const { signUp } = useAuth();
  const { mutate: signup, isPending } = useRegister();
  // const [loading, setLoading] = useState(false);
  const { control, handleSubmit } = useForm({
    resolver: zodResolver(RegisterSchema),
    mode: "onChange",
    defaultValues: {
      email: "",
      password: "",
      confirmPassword: "",
      asEmployer: false,
      consent: false,
    },
  });

  const onSubmit = async (data: RegisterFormData) => {
    signup(
      { ...data },
      {
        onSuccess: (data) => {
          queryClient.invalidateQueries({ queryKey: ["me"] });
          navigate(data.target);
        },

        onError: () => {
          toast.error("Failed to create an account. Try again later");
        },
      },
    );
    // setLoading(true);
    // try {
    //   await signUp(data);
    // } catch (err) {
    //   toast.error("Something went wrong");
    // } finally {
    //   setLoading(false);
    // }
  };

  return (
    <TabsContent value="sign-up">
      <form
        id="sign-up-form"
        className="my-5 flex flex-col items-start space-y-5"
        onSubmit={handleSubmit(onSubmit)}
      >
        <Controller
          name="email"
          control={control}
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <FieldLabel htmlFor={field.name}>
                {t("auth.form.email.field")}
              </FieldLabel>
              <Input
                {...field}
                id={field.name}
                aria-invalid={fieldState.invalid}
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
              <FieldLabel htmlFor={field.name}>
                {t("auth.form.password.field")}
              </FieldLabel>
              <PasswordInput
                {...field}
                id={field.name}
                aria-invalid={fieldState.invalid}
                placeholder={t("auth.form.password.placeholder")}
              />
              {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
            </Field>
          )}
        />
        <Controller
          control={control}
          name="confirmPassword"
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <FieldLabel htmlFor={field.name}>
                {t("auth.form.confirm_password.field")}
              </FieldLabel>
              <PasswordInput
                {...field}
                id={field.name}
                aria-invalid={fieldState.invalid}
                placeholder={t("auth.form.confirm_password.field")}
              />
              {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
            </Field>
          )}
        />
        <Controller
          name="asEmployer"
          control={control}
          defaultValue={false}
          render={({ field, fieldState }) => (
            <FieldSet className="w-full">
              <FieldLegend
                variant="label"
                className="text-transparent text-xs select-none hidden"
              >
                Sign up as a company
              </FieldLegend>
              <FieldGroup data-slot="checkbox-group">
                <Field
                  orientation="horizontal"
                  data-invalid={fieldState.invalid}
                >
                  <Checkbox
                    id={field.name}
                    name={field.name}
                    aria-invalid={fieldState.invalid}
                    checked={field.value}
                    onCheckedChange={field.onChange}
                  />
                  <FieldContent>
                    <FieldLabel htmlFor={field.name} className="">
                      {t("auth.form.as_employer.field")}
                    </FieldLabel>
                    <FieldDescription>
                      {t("auth.form.as_employer.desc")}
                    </FieldDescription>
                  </FieldContent>
                </Field>
              </FieldGroup>
              <FieldError
                errors={fieldState.invalid ? [fieldState.error] : []}
              />
            </FieldSet>
          )}
        />
        <Controller
          name="consent"
          control={control}
          defaultValue={false}
          render={({ field, fieldState }) => (
            <FieldSet className="w-full">
              <FieldLegend
                variant="label"
                className="text-transparent text-xs select-none hidden"
              >
                Accept
              </FieldLegend>
              <FieldGroup data-slot="checkbox-group">
                <Field
                  orientation="horizontal"
                  data-invalid={fieldState.invalid}
                >
                  <Checkbox
                    id={field.name}
                    name={field.name}
                    aria-invalid={fieldState.invalid}
                    checked={field.value}
                    onCheckedChange={field.onChange}
                  />
                  <FieldContent>
                    <FieldLabel htmlFor={field.name} className="">
                      {t("auth.form.terms_consent.field")}
                    </FieldLabel>
                    <FieldDescription>
                      {t("auth.form.terms_consent.desc")}
                    </FieldDescription>
                  </FieldContent>
                </Field>
              </FieldGroup>
              <FieldError
                errors={fieldState.invalid ? [fieldState.error] : []}
              />
            </FieldSet>
          )}
        />
      </form>
      <Separator />
      <DialogFooter className="mt-5 sm:justify-start">
        <Button
          form="sign-up-form"
          className="w-full"
          type="submit"
          disabled={isPending}
        >
          {t("auth.form.sign_up_cta")}
        </Button>
      </DialogFooter>
    </TabsContent>
  );
};

export default SignUpTab;
