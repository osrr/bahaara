import { useDeleteLang } from "@/hooks/profile/use_profile_lang";
import { cn } from "@/lib/utils";
import type { ProfileLanguage } from "@/types";
import { X } from "lucide-react";
import toast from "react-hot-toast";

interface ProfileLangItemProps {
  lang: ProfileLanguage;
  isOwner: boolean;
}

const ProfileLangItem = ({ lang, isOwner }: ProfileLangItemProps) => {
  const { mutate: deleteLang, isPending } = useDeleteLang(
    lang.languageId,
    lang.profileId,
  );

  const handleDelete = () => {
    deleteLang(
      {},
      {
        onSuccess: () => {
          toast.success("Profile language deleted");
        },

        onError: () => {
          toast.error("Failed to delete profile language");
        },
      },
    );
  };

  return (
    <div className="inline-flex items-center gap-2 bg-muted border border-border rounded-lg px-3 py-1.5">
      <span className="text-sm font-medium">
        {lang.language.name.charAt(0).toUpperCase() +
          lang.language.name.slice(1).toLowerCase()}
      </span>
      <span className="text-xs text-muted-foreground capitalize">
        {lang.level.toLowerCase()}
      </span>
      {isOwner && (
        <>
          <div className="w-px h-3 bg-border" />
          <button
            onClick={handleDelete}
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

export default ProfileLangItem;
