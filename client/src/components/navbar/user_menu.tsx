import { FaUser } from "react-icons/fa6";
import { useNavigate } from "react-router";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "../ui/dropdown-menu";
import { useAuth, useLogout, useMe } from "@/hooks/use_auth";
import { useTranslation } from "react-i18next";
import { Briefcase, FileUser, LogOut, Ship, User, UserPen } from "lucide-react";
import { Button } from "../ui/button";
import { useQueryClient } from "@tanstack/react-query";

interface UserMenuProps {
  userId: string;
}

const UserMenu = ({ userId }: UserMenuProps) => {
  const queryClient = useQueryClient();
  const { t } = useTranslation();
  const { data: me } = useMe();
  const { mutate: logout, isPending } = useLogout();
  const user = me?.user;
  const isEmployer = me?.isEmployer;

  // const { user, logOut, isEmployer } = useAuth();
  const navigate = useNavigate();

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" size="icon" className="h-8 w-8 rounded-lg">
          <User className="w-4 h-4" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="min-w-52" align="end">
        <DropdownMenuLabel className="text-xs text-muted-foreground font-normal">
          {isEmployer ? "Employer account" : "Seafarer account"}
        </DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuGroup>
          <DropdownMenuItem
            onClick={() =>
              navigate(
                isEmployer
                  ? `/companies/${user?.companyId}`
                  : `/profile/${user?.profileId}`,
              )
            }
          >
            <UserPen />
            {t("nav.user_menu.profile")}
          </DropdownMenuItem>
          <DropdownMenuItem
            onClick={() =>
              navigate(
                isEmployer
                  ? `/companies/${user?.companyId}/jobs`
                  : `/profile/${user?.profileId}/my-jobs`,
              )
            }
          >
            <FileUser />
            My Jobs
          </DropdownMenuItem>
        </DropdownMenuGroup>
        {isEmployer && (
          <>
            <DropdownMenuSeparator />
            <DropdownMenuGroup>
              <DropdownMenuItem
                onClick={() => navigate(`/jobs/post/${user?.companyId}`)}
              >
                <Briefcase />
                Post Job
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => navigate("/vessels/create")}>
                <Ship />
                Add Ship
              </DropdownMenuItem>
            </DropdownMenuGroup>
          </>
        )}
        <DropdownMenuSeparator />
        <DropdownMenuItem
          className="text-destructive focus:text-destructive"
          onClick={() => {
            logout(
              {},
              {
                onSuccess: () => {
                  queryClient.clear();
                  navigate("/", { replace: true });
                },
              },
            );
          }}
          disabled={isPending}
        >
          <LogOut />
          {t("nav.user_menu.sign_out")}
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
};

export default UserMenu;
