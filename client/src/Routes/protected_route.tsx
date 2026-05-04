import Loader from "@/components/loader";
import { Navigate } from "react-router";

interface ProtectedRouteProps {
  isOwner: boolean | undefined;
  isLoading: boolean;
  children: React.ReactNode;
  fallbackPath: string;
}

const ProtectedRoute = ({
  isOwner,
  isLoading,
  children,
  fallbackPath,
}: ProtectedRouteProps) => {
  if (isLoading) return <Loader />;

  if (!isOwner) {
    return <Navigate to={fallbackPath} replace />;
  }

  return <>{children}</>;
};

export default ProtectedRoute;
