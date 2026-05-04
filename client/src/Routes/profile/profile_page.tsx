import { Navigate, useLoaderData, useNavigate, useParams } from "react-router";
import countries from "country-list";
import "flag-icons/css/flag-icons.min.css";
import toast from "react-hot-toast";
import { BsDot } from "react-icons/bs";
import ProfileCreator from "@/components/profile/profile_creation";
import { useProfile, useProfileContext } from "@/hooks/use_profile";
import { Skeleton } from "@/components/ui/skeleton";
import { Calendar, Copy, Ellipsis, Pen } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";
import ProfileDocuments from "@/components/profile/profile_documents";
import { formatDate } from "@/lib/utils";
import ProfileExperience from "@/components/profile/profile_experience";
import ProfileCertificates from "@/components/profile/profile_certificates";
import ProfileSkills from "@/components/profile/profile_skills";
import ProfileEducations from "@/components/profile/profile_educations";
import ProfileLanguages from "@/components/profile/profile_languages";
import UserAvatar from "@/components/user_avatar";

const ProfilePage = () => {
  const params = useParams();
  const navigate = useNavigate();
  const { data: context, isLoading } = useProfileContext(params.profileId!);
  // const { data } = useLoaderData();
  // console.log("LOADER DATA:", data);
  const profile = context?.profile;
  // const isAuth = params.userId === me?.user.id;

  const copyProfileToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      toast.success("Copied profile link");
    } catch {
      toast.error("Failed to copy profile link");
    }
  };

  // if (user?.id === params.userId && !user?.hasProfile)
  //   return <ProfileCreator />;

  // if (!me?.user.profileId) return <Navigate to={"/profile/create"} replace />;

  if (isLoading || !profile)
    return (
      <div className="container mx-auto max-w-3xl px-4 py-8 space-y-4">
        {Array.from({ length: 5 }).map((_, i) => (
          <Skeleton key={i} className="h-40 w-full rounded-xl" />
        ))}
      </div>
    );

  return (
    <div className="container mx-auto max-w-3xl px-4 py-8 space-y-4">
      {/* Header card */}
      <div className="border border-border rounded-2xl overflow-hidden">
        {/* Banner */}
        <div className="h-24 bg-gradient-to-r from-primary to-primary/60" />

        {/* Profile info */}
        <div className="px-5 pb-5">
          <div className="flex items-end justify-between -mt-10 mb-4">
            {/* <div className="w-20 h-20 rounded-full border-4 border-background bg-muted overflow-hidden flex items-center justify-center text-xl font-semibold text-primary shrink-0">
              {profile.imageUrl ? (
                <img
                  src={profile.imageUrl}
                  alt="profile"
                  className="w-full h-full object-cover"
                />
              ) : (
                `${profile.firstName[0]}${profile.lastName[0]}`.toUpperCase()
              )}
            </div> */}
            <UserAvatar
              imageKey={profile.imageUrl}
              initials={`${profile.firstName[0].toUpperCase()}${profile.lastName[0].toUpperCase()}`}
              className="w-20 h-20 border-4 border-background bg-muted overflow-hidden text-primary rounded-full flex items-center justify-center "
              fallbackClassname="text-xl font-semibold"
            />
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline" size="icon" className="h-8 w-8">
                  <Ellipsis className="w-4 h-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuLabel>Profile actions</DropdownMenuLabel>
                {context.isOwner && (
                  <DropdownMenuItem
                    onClick={() =>
                      navigate(`/profile/${params.profileId}/edit`)
                    }
                  >
                    <Pen className="w-4 h-4 mr-2" />
                    Edit profile
                  </DropdownMenuItem>
                )}
                <DropdownMenuItem onClick={copyProfileToClipboard}>
                  <Copy className="w-4 h-4 mr-2" />
                  Share
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>

          <div className="space-y-1 mb-3">
            <h1 className="text-lg font-semibold capitalize">
              {profile.firstName} {profile.lastName}
            </h1>
            <p className="text-sm text-muted-foreground">
              {profile.user.email}
            </p>
          </div>

          <div className="flex flex-wrap gap-2 mb-3">
            {profile.nationality && (
              <span className="inline-flex items-center gap-1.5 text-xs px-2.5 py-1 rounded-lg bg-muted text-muted-foreground border border-border">
                <span
                  className={`fi fi-${profile.nationality.toLowerCase()}`}
                />
                {countries.getName(profile.nationality)}
              </span>
            )}
            {profile.dob && (
              <span className="inline-flex items-center gap-1.5 text-xs px-2.5 py-1 rounded-lg bg-muted text-muted-foreground border border-border">
                <Calendar className="w-3 h-3" />
                {formatDate(profile.dob)}
              </span>
            )}
          </div>

          {profile.description && (
            <p className="text-sm text-muted-foreground leading-relaxed">
              {profile.description}
            </p>
          )}
        </div>
      </div>

      {/* Section components */}
      <ProfileDocuments profile={profile} isOwner={context.isOwner} />
      <ProfileExperience profile={profile} isOwner={context.isOwner} />
      <ProfileCertificates profile={profile} isOwner={context.isOwner} />
      <ProfileSkills profile={profile} isOwner={context.isOwner} />
      <ProfileEducations profile={profile} isOwner={context.isOwner} />
      <ProfileLanguages profile={profile} isOwner={context.isOwner} />
    </div>
  );
};

export default ProfilePage;
