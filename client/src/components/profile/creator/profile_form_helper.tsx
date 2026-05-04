import type { Control, FieldErrors, UseFormRegister } from "react-hook-form";
import * as z from "zod";

export type PageProps = {
  register: UseFormRegister<ProfileFormData>;
  errors: FieldErrors<ProfileFormData>;
  control: Control<ProfileFormData>;
};

export type ProfileFormData = z.infer<typeof ProfileSchema>;

export const ProfileSchema = z.object({
  firstName: z
    .string()
    .min(2, { error: "First name must be at least two characters long" }),
  lastName: z
    .string()
    .min(2, { error: "Last name must be at least two characters long" }),
  dob: z.coerce
    .date()
    .max(new Date(), { error: "Date cannot be in the future" })
    .min(new Date("1900-01-01"), { error: "Invalid date" })
    .optional(),
  nationality: z.string().optional(),
  imageUrl: z
    .instanceof(File)
    .refine((file) => file.size <= 4 * 1024 * 1024, {
      error: "Image must be less than 4MB",
    })
    .refine(
      (file) =>
        ["image/jpeg", "image/jpg", "image/png", "image/webp"].includes(
          file.type,
        ),
      {
        error: "Only JPEG, JPG, PNG or WEBP files are allowed",
      },
    )
    .optional(),
  description: z
    .string()
    .max(120, {
      error: "Description length should be a maximum of 120 characters",
    })
    .optional(),
});
