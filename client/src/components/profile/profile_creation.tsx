import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import {
  ProfileSchema,
  type ProfileFormData,
} from "./creator/profile_form_helper";
import { useNavigate, useParams } from "react-router";
import { Button } from "../ui/button";
import AvatarInput from "../inputs/avatar_input";
import toast from "react-hot-toast";
import type { FieldConfig } from "@/types";
import { COUNTRY_OPTIONS } from "@/constants";
import RenderField from "../inputs/render_field";
import { cn } from "@/lib/utils";
import { useCreateProfile } from "@/hooks/use_profile";
import OnlyNewSeekers from "@/Routes/new_user_route";

const fieldConfig: Record<keyof ProfileFormData, FieldConfig | null> = {
  firstName: {
    label: "First name",
    type: "input",
  },
  lastName: {
    label: "Last name",
    type: "input",
  },
  dob: {
    label: "Date of birth",
    type: "date",
  },
  nationality: {
    label: "Nationality",
    type: "select",
    options: COUNTRY_OPTIONS,
  },
  description: {
    label: "Description",
    type: "textarea",
  },
  imageUrl: null,
};

const ProfileCreator = () => {
  const navigate = useNavigate();
  const { mutate: create, isPending } = useCreateProfile();
  const [imageUrl, setImageUrl] = useState<string | null | undefined>(
    undefined,
  );

  const { control, handleSubmit } = useForm({
    resolver: zodResolver(ProfileSchema),
    defaultValues: {
      firstName: "",
      lastName: "",
      dob: "",
      nationality: "",
      description: "",
    },
  });

  const onSubmit = async (data: ProfileFormData) => {
    create(
      { ...data, imageUrl },
      {
        onSuccess: (profile) => {
          toast.success("Created profile");
          console.log(profile);
          navigate(`/profile/${profile.id}`);
        },
        onError: () => {
          toast.error("Failed to create profile");
        },
      },
    );
  };

  return (
    <OnlyNewSeekers>
      <div className="container mx-auto max-w-3xl py-6">
        <h1 className="text-2xl font-semibold text-primary">
          Create your profile
        </h1>
        <p className="text-sm text-primary/60 mt-2">
          Fill out the form to create your profile
        </p>
        <AvatarInput onImageSaved={setImageUrl} imageUrl={""} />
        <form
          onSubmit={handleSubmit(onSubmit)}
          className="grid grid-cols-1 sm:grid-cols-2 gap-4 my-5"
        >
          {(Object.keys(ProfileSchema.shape) as (keyof ProfileFormData)[])
            .filter((field) => fieldConfig[field] !== null)
            .map((field) => (
              <RenderField
                key={field}
                fieldKey={field}
                control={control}
                config={fieldConfig[field]!}
                parentClass={cn(
                  field === "description"
                    ? "col-span-full"
                    : "col-span-full md:col-span-1",
                )}
                textareaClass="h-[215px]"
              />
            ))}
          <Button className="col-start-2" disabled={isPending}>
            Save
          </Button>
        </form>
      </div>
    </OnlyNewSeekers>
  );
};

export default ProfileCreator;
