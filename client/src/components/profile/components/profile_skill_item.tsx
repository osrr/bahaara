import { FiX } from "react-icons/fi";
import { cn } from "../../../lib/utils";
import type { ProfileSkill } from "../../../types";
import { useDeleteProfileSkill } from "@/hooks/profile/use_profile_skills";
import { X } from "lucide-react";
import toast from "react-hot-toast";

interface ProfileSkillItemProps {
  skill: ProfileSkill;
  isOwner: boolean;
}
const ProfileSkillItem = ({ skill, isOwner }: ProfileSkillItemProps) => {
  const { mutate: deleteSkill, isPending } = useDeleteProfileSkill(
    skill.skillId,
    skill.profileId,
  );

  const handleDelete = () => {
    deleteSkill(
      {},
      {
        onSuccess: () => {
          toast.success("Deleted skill");
        },

        onError: () => {
          toast.error("Failed to delete skill");
        },
      },
    );
  };

  return (
    <div className="inline-flex items-center gap-2 bg-muted border border-border rounded-lg px-3 py-1.5">
      <span className="text-sm font-medium">{skill.skill.name}</span>
      <span className="text-xs text-muted-foreground capitalize">
        {skill.level.toLowerCase()}
      </span>
      {isOwner && (
        <>
          <div className="w-px h-3 bg-border" />
          <button
            onClick={() =>
              deleteSkill(
                {},
                {
                  onSuccess: () => toast.success("Deleted skill"),
                  onError: () => toast.error("Failed to delete skill"),
                },
              )
            }
            disabled={isPending}
            className="text-muted-foreground hover:text-destructive transition-colors"
          >
            <X className="w-3 h-3" />
          </button>
        </>
      )}
    </div>
  );
};

export default ProfileSkillItem;
