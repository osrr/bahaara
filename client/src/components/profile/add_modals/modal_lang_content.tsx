import { zodResolver } from "@hookform/resolvers/zod";
import { useContext, useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import * as z from "zod";
import type { FieldConfig, SelectOption } from "../../../types";
import { languageLevelOptions } from "../../../constants";
import axios from "axios";
import toast from "react-hot-toast";
import RenderField from "@/components/inputs/render_field";
import { useCreateLang, useLangs } from "@/hooks/profile/use_profile_lang";
import { Button } from "@/components/ui/button";
import { dispatchEscapeKey } from "@/lib/utils";
import { DialogContainerContext } from "../profile_section";
import { LANGUAGES } from "@/data/languages";

const LangSchema = z.object({
  languageId: z
    .string()
    .min(1, { error: "Language must be at least 1 character long" }),
  level: z.enum(["BASIC", "CONVERSATIONAL", "PROFESSIONAL", "NATIVE"], {
    error: "Please select a level",
  }),
});
export type LangFormData = z.infer<typeof LangSchema>;

interface ModalLangContentProps {
  profileId: string;
  formId: string;
}

const ModalLangContent = ({ profileId, formId }: ModalLangContentProps) => {
  const comboboxContainerRef = useContext(DialogContainerContext);
  // const [languageOptions, setLanguageOptions] = useState<SelectOption[]>([]);
  // const { data } = useLangs();
  const { mutate: createLang, isPending } = useCreateLang(profileId);

  // const langs = data?.data;

  const fieldConfig: Record<keyof LangFormData, FieldConfig | null> = {
    languageId: {
      label: "Language",
      type: "select",
      placeholder: "e.g. English",
      options: LANGUAGES,
    },
    level: {
      label: "Proficiency",
      type: "select",
      placeholder: "e.g. Expert",
      options: languageLevelOptions,
    },
  };

  // useEffect(() => {
  //   setLanguageOptions(
  //     langs?.map((l) => ({ value: l.id, label: l.name })) as SelectOption[],
  //   );
  // }, [langs]);

  const { control, handleSubmit } = useForm({
    resolver: zodResolver(LangSchema),
    defaultValues: {
      languageId: "",
    },
  });

  const onSubmit = async (data: LangFormData) => {
    createLang(
      { ...data },
      {
        onSuccess: () => {
          dispatchEscapeKey();
          toast.success("Added language");
        },

        onError: () => {
          toast.error("Failed to add language");
        },
      },
    );
  };

  return (
    <form
      id={formId}
      onSubmit={handleSubmit(onSubmit)}
      className="flex flex-col items-center gap-4"
    >
      {(Object.keys(LangSchema.shape) as (keyof LangFormData)[])
        .filter((field) => field !== null)
        .map((field) => (
          <RenderField
            key={field}
            fieldKey={field}
            control={control}
            config={fieldConfig[field]!}
            comboboxContainer={comboboxContainerRef}
          />
        ))}
      <Button className="w-full" disabled={isPending}>
        Add
      </Button>
    </form>
  );
};

export default ModalLangContent;
