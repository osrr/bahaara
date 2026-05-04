import { FiX } from "react-icons/fi";
import toast from "react-hot-toast";
import axios from "axios";
import { FaPlus } from "react-icons/fa6";
import ModalLangContent from "./add_modals/modal_lang_content";
import { cn } from "../../lib/utils";
import type { Profile } from "../../types";
import {
  useCreateLang,
  useProfileLangs,
} from "@/hooks/profile/use_profile_lang";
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
import ProfileLangItem from "./components/profile_lang_item";
import ProfileSection from "./profile_section";

interface ProfileLanguagesProps {
  profile: Profile;
  isOwner: boolean;
}

const ProfileLanguages = ({ profile, isOwner }: ProfileLanguagesProps) => {
  const { data: langs, isLoading } = useProfileLangs(profile.id);

  return (
    <ProfileSection
      title="Languages"
      isAuth={isOwner}
      isEmpty={!langs?.length}
      emptyMessage="No Languages added yet"
      dialogTitle="Add language"
      dialogDescription="Add a language to your profile"
      dialogContent={
        <ModalLangContent formId="lang-form" profileId={profile.id} />
      }
    >
      <div className="flex flex-wrap gap-2">
        {langs?.map((lang) => (
          <ProfileLangItem
            key={lang.languageId}
            lang={lang}
            isOwner={isOwner}
          />
        ))}
      </div>
    </ProfileSection>
  );
};

export default ProfileLanguages;
