import type { Profile } from "@/types";
import ProfileSection from "./profile_section";
import { useProfileDocs } from "@/hooks/profile/use_profile_docs";
import ModalDocContent from "./add_modals/modal_doc_content";
import ProfileDocItem from "./components/profile_doc_item";

interface ProfileDocumentsProps {
  profile: Profile;
  isOwner: boolean;
}

const ProfileDocuments = ({ profile, isOwner }: ProfileDocumentsProps) => {
  const { data: context } = useProfileDocs(profile.id);

  return (
    <ProfileSection
      title="Documents"
      isAuth={isOwner}
      isEmpty={!context?.meta.total}
      emptyMessage="No documents added yet"
      dialogTitle="Add document"
      dialogDescription="Add your maritime documents (e.g. passport, SID)"
      dialogContent={
        <ModalDocContent formId="doc-form" profileId={profile.id} />
      }
    >
      <div className="space-y-2">
        {context?.data.map((doc) => (
          <ProfileDocItem key={doc.id} document={doc} isOwner={isOwner} />
        ))}
      </div>
    </ProfileSection>
  );
};

export default ProfileDocuments;
