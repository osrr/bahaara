// components/SeafarerCard.tsx
import { useNavigate } from "react-router";
import { MapPin, Briefcase, Calendar } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import type { Profile, User } from "@/types";
import countries from "country-list";
import UserAvatar from "../user_avatar";

interface SeafarerCardProps {
  profile: Profile & { user: User };
}

const SeafarerCard = ({ profile }: SeafarerCardProps) => {
  const navigate = useNavigate();

  return (
    <div
      onClick={() => navigate(`/profile/${profile.id}`)}
      className="border border-border rounded-2xl p-4 bg-background hover:border-border/80 hover:bg-muted/20 transition-all cursor-pointer w-full space-y-3"
    >
      {/* Header */}
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-start gap-3">
          {/* <div className="w-11 h-11 rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center text-primary text-sm font-semibold shrink-0 overflow-hidden">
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
            initials={`${profile.firstName[0]}${profile.lastName[0]}`.toUpperCase()}
            className="w-11 h-11 font-semibold rounded-full flex items-center justify-center"
            fallbackClassname="bg-primary/10 border border-primary/20"
          />
          <div>
            <h2 className="text-sm font-semibold text-foreground leading-tight">
              {profile.firstName} {profile.lastName}
            </h2>
            <p className="text-xs text-muted-foreground mt-0.5">
              {profile.user.email}
            </p>
          </div>
        </div>
        {profile.nationality && (
          <span
            className={`fi fi-${profile.nationality.toLowerCase()} text-lg shrink-0`}
          />
        )}
      </div>

      {/* Description */}
      {profile.description && (
        <p className="text-xs text-muted-foreground leading-relaxed line-clamp-2">
          {profile.description}
        </p>
      )}

      {/* Pills */}
      <div className="flex flex-wrap gap-1.5">
        {profile.nationality && (
          <span className="inline-flex items-center gap-1 text-xs px-2.5 py-1 rounded-lg bg-muted text-muted-foreground border border-border">
            <MapPin className="w-3 h-3" />
            {countries.getName(profile.nationality)}
          </span>
        )}
        {profile.dob && (
          <span className="inline-flex items-center gap-1 text-xs px-2.5 py-1 rounded-lg bg-muted text-muted-foreground border border-border">
            <Calendar className="w-3 h-3" />
            {new Date().getFullYear() - new Date(profile.dob).getFullYear()} yrs
          </span>
        )}
      </div>

      {/* Footer */}
      <div className="flex items-center justify-between pt-2 border-t border-border/50">
        <div className="flex items-center gap-1 text-xs text-muted-foreground">
          <Briefcase className="w-3 h-3" />
          <span>{profile.user.email}</span>
        </div>
      </div>
    </div>
  );
};

export default SeafarerCard;
