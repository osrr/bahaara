import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import * as z from "zod";
import type { FieldConfig } from "../../../types";
import toast from "react-hot-toast";
import {
  useCreateProfileSkill,
  useSkills,
} from "@/hooks/profile/use_profile_skills";
import RenderField from "@/components/inputs/render_field";
import { Button } from "@/components/ui/button";
import { dispatchEscapeKey, getSkillLabel } from "@/lib/utils";
import { useContext } from "react";
import { DialogContainerContext } from "../profile_section";

const skillLevelOptions = [
  { value: "Beginner", label: "Beginner" },
  { value: "Intermediate", label: "Intermediate" },
  { value: "Advanced", label: "Advanced" },
  { value: "Expert", label: "Expert" },
];

const SkillSchema = z.object({
  skillName: z.string().min(1, { error: "Skill name is required" }),
  skillLevel: z.enum(["Beginner", "Intermediate", "Advanced", "Expert"]),
});

type SkillFormData = z.infer<typeof SkillSchema>;

interface ModalSkillContentProps {
  formId: string;
  profileId: string;
}

const ModalSkillContent = ({ formId, profileId }: ModalSkillContentProps) => {
  const comboboxContainerRef = useContext(DialogContainerContext);
  const { data, isLoading } = useSkills();
  const { mutate: createSkill, isPending } = useCreateProfileSkill(profileId);
  const { handleSubmit, control } = useForm({
    resolver: zodResolver(SkillSchema),
    defaultValues: {
      skillName: "",
    },
  });

  const skills = data?.data;

  if (isLoading || !skills) return <h1>loading...</h1>;
  const skillsOptions = skills.map((s) => ({
    value: s.name,
    label: getSkillLabel(s.name),
  }));
  const fieldConfig: Record<keyof SkillFormData, FieldConfig> = {
    skillName: {
      label: "Name",
      type: "create-select",
      placeholder: "e.g. Dynamic Positioning",
      options: skillsOptions,
    },
    skillLevel: {
      label: "Level",
      type: "select",
      placeholder: "e.g. Expert",
      options: skillLevelOptions,
    },
  };

  const onSubmit = (data: SkillFormData) => {
    createSkill(
      { ...data },
      {
        onSuccess: () => {
          dispatchEscapeKey();
          toast.success("Added a new skill");
        },

        onError: () => {
          toast.error("Failed to add a new skill");
        },
      },
    );
  };

  return (
    <form
      className="w-full space-y-4"
      id={formId}
      onSubmit={handleSubmit(onSubmit)}
    >
      {(Object.keys(SkillSchema.shape) as (keyof SkillFormData)[]).map(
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
      <Button disabled={isPending} className="w-full">
        Add
      </Button>
    </form>
  );
};

export default ModalSkillContent;
