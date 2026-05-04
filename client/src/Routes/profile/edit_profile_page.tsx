import {
  ProfileSchema,
  type ProfileFormData,
} from "@/components/profile/creator/profile_form_helper";
import Input from "../../components/inputs/input";
import type { FieldConfig, Profile } from "../../types";
import { useNavigate, useParams } from "react-router";
import RenderField from "@/components/inputs/render_field";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { cn } from "@/lib/utils";
import {
  useProfile,
  useProfileContext,
  useUpdateProfile,
} from "@/hooks/use_profile";
import toast from "react-hot-toast";
import { Button } from "@/components/ui/button";
import { useEffect, useState } from "react";
import { COUNTRY_OPTIONS } from "@/constants";
import ProtectedRoute from "../protected_route";
import FileInput from "@/components/inputs/file_input";
import AvatarInput from "@/components/inputs/avatar_input";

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

const EditProfilePage = () => {
  const params = useParams();
  const navigate = useNavigate();
  const { data: context } = useProfileContext(params.profileId!);
  const [imageUrl, setImageUrl] = useState<string | null | undefined>(
    undefined,
  );
  const { mutate: updateProfile, isPending } = useUpdateProfile(
    params.profileId!,
  );
  const profile = context?.profile;

  const { control, handleSubmit, reset } = useForm({
    resolver: zodResolver(ProfileSchema),
    defaultValues: {
      firstName: profile?.firstName ?? "",
      lastName: profile?.lastName ?? "",
      dob: profile?.dob ?? "",
      nationality: profile?.nationality ?? "",
      description: profile?.description ?? "",
    },
  });

  useEffect(() => {
    if (profile) {
      reset({
        firstName: profile.firstName ?? "",
        lastName: profile.lastName ?? "",
        dob: profile.dob ?? "",
        nationality: profile.nationality ?? "",
        description: profile.description ?? "",
      });

      setImageUrl(profile.imageUrl);
    }
  }, [profile]);

  const onSubmit = async (data: ProfileFormData) => {
    updateProfile(
      { ...data, imageUrl },
      {
        onSuccess: () => {
          toast.success("Updated profile details");
          navigate(`/profile/${params.profileId}`);
        },

        onError: () => {
          toast.error("Failed to update profile details");
        },
      },
    );
  };

  return (
    // <ProtectedRoute
    //   isOwner={context?.isOwner}
    //   isLoading={isLoading}
    //   fallbackPath={`/profile/${params.profileId}`}
    // >
    <div className="container mx-auto max-w-3xl py-6">
      <h1 className="text-2xl font-semibold text-primary">Contact Details</h1>
      <p className="text-sm text-primary/60 mt-2">Edit your information.</p>
      {/* <FileInput label="Change profile picture" /> */}
      <AvatarInput onImageSaved={setImageUrl} imageUrl={profile?.imageUrl} />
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
          Save Changes
        </Button>
      </form>
    </div>
    // </ProtectedRoute>
  );
};

export default EditProfilePage;
