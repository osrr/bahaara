import { Controller, useForm, type FieldError } from "react-hook-form";
import Input from "../../inputs/input";
import * as z from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import toast from "react-hot-toast";
import axios from "axios";
import type { Education, FieldConfig } from "../../../types";
import RenderField from "@/components/inputs/render_field";
import { Button } from "@/components/ui/button";
import { useCreateEducation } from "@/hooks/profile/use_profile_education";
import { dispatchEscapeKey } from "@/lib/utils";
import { useContext } from "react";
import { DialogContainerContext } from "../profile_section";

interface ModalEducationProps {
  formId: string;
  profileId: string;
}

const EducationSchema = z.object({
  institution: z
    .string()
    .min(1, { error: "Institution name must be at least 1 character long" }),
  degree: z
    .string()
    .min(1, { error: "Degree must be at least 1 character long" }),
  startDate: z.coerce
    .date()
    .min(new Date("1900-01-01"), { error: "Invalid date" })
    .max(new Date(), { error: "Date cannot be in the future" })
    .optional(),
  endDate: z.coerce.date().optional(),
});

type EducationFormData = z.infer<typeof EducationSchema>;

const fieldConfig: Record<keyof EducationFormData, FieldConfig> = {
  institution: {
    label: "Institution",
    type: "input",
    placeholder: "e.g. Harvard University",
  },
  degree: {
    label: "Degree",
    type: "input",
  },
  startDate: {
    label: "Start Date",
    type: "date",
    placeholder: "... Select date",
    dateLimit: { type: "past" },
  },
  endDate: {
    label: "End Date",
    type: "date",
    placeholder: "... Select date",
    dateLimit: { type: "after", fieldKey: "startDate" },
  },
};

const ModalEducationContent = ({ formId, profileId }: ModalEducationProps) => {
  const comboboxContainerRef = useContext(DialogContainerContext);
  const { mutate: createEducation, isPending } = useCreateEducation(profileId);
  const { control, handleSubmit } = useForm({
    resolver: zodResolver(EducationSchema),
    shouldUnregister: false,
    defaultValues: {
      institution: "",
      degree: "",
      startDate: undefined,
      endDate: undefined,
    },
  });

  const onSubmit = async (data: EducationFormData) => {
    createEducation(
      { ...data },
      {
        onSuccess: () => {
          dispatchEscapeKey();
          toast.success("Added education");
        },

        onError: () => {
          toast.error("Failed to add education");
        },
      },
    );
  };

  return (
    <form id={formId} onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      {(Object.keys(EducationSchema.shape) as (keyof EducationFormData)[]).map(
        (field) => (
          <RenderField
            key={field}
            fieldKey={field}
            control={control}
            config={fieldConfig[field]}
            comboboxContainer={comboboxContainerRef}
          />
        ),
      )}
      <Button className="w-full" disabled={isPending}>
        Add
      </Button>
    </form>
  );
};

export default ModalEducationContent;
