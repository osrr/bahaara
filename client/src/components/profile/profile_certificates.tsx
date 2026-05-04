import ModalCertContent from "./add_modals/modal_cert_content";
import type { Profile } from "../../types";
import ProfileCertificateItem from "./components/profile_certificate_item";
import { useProfileCertificates } from "@/hooks/profile/use_profile_certificates";
import ProfileSection from "./profile_section";

interface ProfileCertificatesProps {
  profile: Profile;
  isOwner: boolean;
}

export const ProfileCertificates = ({
  profile,
  isOwner,
}: ProfileCertificatesProps) => {
  const { data: context } = useProfileCertificates(profile.id);

  return (
    <ProfileSection
      title="Certificates"
      isAuth={isOwner}
      isEmpty={!context?.meta.total}
      emptyMessage="No certificates added yet"
      dialogTitle="Add certificate"
      dialogDescription="Showcase your certifications"
      dialogContent={
        <ModalCertContent formId="cert-form" profileId={profile.id} />
      }
    >
      <div className="space-y-2">
        {context?.data.map((cert) => (
          <ProfileCertificateItem
            key={cert.id}
            certificate={cert}
            isOwner={isOwner}
          />
        ))}
      </div>
    </ProfileSection>
  );
};

export default ProfileCertificates;
