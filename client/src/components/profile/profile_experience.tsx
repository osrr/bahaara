import ModalExpContent from "./add_modals/modal_exp_content";
import type { Profile } from "../../types";
import ProfileExperienceItem from "./components/profile_experience_item";
import { useProfileExperiences } from "@/hooks/profile/use_profile_experiences";
import ProfileSection from "./profile_section";

interface ProfileExperienceProps {
  profile: Profile;
  isOwner: boolean;
}

const ProfileExperience = ({ profile, isOwner }: ProfileExperienceProps) => {
  const { data: context } = useProfileExperiences(profile.id);

  return (
    <ProfileSection
      title="Experience"
      isAuth={isOwner}
      isEmpty={!context?.meta.total}
      emptyMessage="No experience added yet"
      dialogTitle="Add experience"
      dialogDescription="Showcase your sea service"
      dialogContent={
        <ModalExpContent formId="exp-form" profileId={profile.id} />
      }
    >
      <div className="space-y-2">
        {context?.data.map((exp) => (
          <ProfileExperienceItem
            key={exp.id}
            experience={exp}
            isOwner={isOwner}
          />
        ))}
      </div>
    </ProfileSection>
  );
};

export default ProfileExperience;
