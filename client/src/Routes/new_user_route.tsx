import Loader from "@/components/loader";
import { useMe } from "@/hooks/use_auth";
import { Navigate } from "react-router";

const OnlyNewSeekers = ({ children }: { children: React.ReactNode }) => {
  const { data: me, isLoading } = useMe();

  if (isLoading) return <Loader />;

  if (!me || me.user.role !== "SEEKER") return <Navigate to={"/"} />;

  if (me.user.profileId)
    return <Navigate to={`/profile/${me.user.profileId}`} />;

  return <>{children}</>;
};

export default OnlyNewSeekers;
