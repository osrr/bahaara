import type { Profile } from "../../types";
import ProfileEducationItem from "./components/profile_education_item";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "../ui/dialog";
import { Plus } from "lucide-react";
import { Button } from "../ui/button";
import ModalEducationContent from "./add_modals/modal_education_content";
import { useProfileEducations } from "@/hooks/profile/use_profile_education";
import ProfileSection from "./profile_section";

interface ProfileEducationsProps {
  isOwner: boolean;
  profile: Profile;
}

const ProfileEducations = ({ isOwner, profile }: ProfileEducationsProps) => {
  const { data: educations } = useProfileEducations(profile.id);

  return (
    <ProfileSection
      title="Education"
      isAuth={isOwner}
      isEmpty={!educations?.length}
      emptyMessage="No experience added yet"
      dialogTitle="Add experience"
      dialogDescription="Showcase your sea service"
      dialogContent={
        <ModalEducationContent formId="exp-form" profileId={profile.id} />
      }
    >
      <div className="space-y-2">
        {educations?.map((ed) => (
          <ProfileEducationItem key={ed.id} education={ed} isOwner={isOwner} />
        ))}
      </div>
    </ProfileSection>
  );
};

export default ProfileEducations;
