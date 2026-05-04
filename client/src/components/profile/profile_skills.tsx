import ModalSkillContent from "./add_modals/modal_skill_content";
import type { Profile } from "../../types";
import ProfileSkillItem from "./components/profile_skill_item";
import { useProfileSkills } from "@/hooks/profile/use_profile_skills";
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
import ProfileSection from "./profile_section";

interface ProfileSkillsProps {
  profile: Profile;
  isOwner: boolean;
}

const ProfileSkills = ({ profile, isOwner }: ProfileSkillsProps) => {
  const { data: skills } = useProfileSkills(profile.id);

  return (
    <ProfileSection
      title="Skills"
      isAuth={isOwner}
      isEmpty={!skills?.length}
      emptyMessage="No Skills added yet"
      dialogTitle="Add skill"
      dialogDescription="Add a skill to your profile"
      dialogContent={
        <ModalSkillContent formId="skill-form" profileId={profile.id} />
      }
    >
      <div className="flex flex-wrap gap-2">
        {skills?.map((skill) => (
          <ProfileSkillItem
            key={skill.skillId}
            skill={skill}
            isOwner={isOwner}
          />
        ))}
      </div>
    </ProfileSection>
  );
};

export default ProfileSkills;
