import { getFullAvatarLink } from "@/lib/supabase";
import { cn } from "@/lib/utils";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";

interface UserAvatarProps {
  imageKey: string | null;
  initials: string;
  className?: string;
  fallbackClassname?: string;
}

const UserAvatar = ({
  imageKey,
  initials,
  className,
  fallbackClassname,
}: UserAvatarProps) => {
  const src = imageKey ? getFullAvatarLink(imageKey) : "";

  // if (src) return <img className={cn(className)} src={src} alt="avatar" />;

  return (
    <div className={cn(className)}>
      <Avatar
        className={cn(
          "rounded-full flex items-center justify-center font-semibold text-primary shrink-0 overflow-hidden p-0",
          className,
        )}
      >
        <AvatarImage src={src} alt="avatar" />
        <AvatarFallback
          className={cn(
            "border-primary/20 text-primary shrink-0 font-semibold",
            fallbackClassname,
          )}
        >
          {initials}
        </AvatarFallback>
      </Avatar>
    </div>
  );
};

export default UserAvatar;
