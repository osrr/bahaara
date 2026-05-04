import { useNavigate } from "react-router";
import { ArrowLeft, Home, Compass, Lock, AlertTriangle } from "lucide-react";
import { Button } from "@/components/ui/button";

interface ErrorPageProps {
  code?: number;
  message?: string;
}

const ErrorPage = ({ code = 404, message }: ErrorPageProps) => {
  const navigate = useNavigate();

  const errors: Record<number, { title: string; description: string }> = {
    404: {
      title: "Page not found",
      description:
        "The page you're looking for doesn't exist or has been moved.",
    },
    403: {
      title: "Access denied",
      description: "You don't have permission to view this page.",
    },
    500: {
      title: "Something went wrong",
      description:
        "We're having trouble on our end. Please try again in a moment.",
    },
  };

  const error = errors[code] ?? {
    title: "Unexpected error",
    description: message ?? "An unexpected error occurred.",
  };

  return (
    <div className="min-h-screen bg-background flex items-center justify-center px-4">
      <div className="max-w-md w-full text-center space-y-6">
        {/* Icon */}
        <div className="flex justify-center">
          <div className="w-16 h-16 rounded-2xl bg-muted border border-border flex items-center justify-center">
            {code === 404 ? (
              <Compass className="w-7 h-7 text-muted-foreground" />
            ) : code === 403 ? (
              <Lock className="w-7 h-7 text-muted-foreground" />
            ) : (
              <AlertTriangle className="w-7 h-7 text-muted-foreground" />
            )}
          </div>
        </div>

        {/* Content */}
        <div className="space-y-2">
          <p className="text-xs font-medium text-muted-foreground tracking-widest uppercase">
            Error {code}
          </p>
          <h1 className="text-2xl font-semibold">{error.title}</h1>
          <p className="text-sm text-muted-foreground leading-relaxed">
            {error.description}
          </p>
        </div>

        {/* Actions */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
          <Button
            onClick={() => navigate(-1)}
            variant="outline"
            className="w-full sm:w-auto gap-2"
          >
            <ArrowLeft className="w-4 h-4" />
            Go back
          </Button>
          <Button
            onClick={() => navigate("/")}
            className="w-full sm:w-auto gap-2"
          >
            <Home className="w-4 h-4" />
            Home
          </Button>
        </div>

        {/* Help links */}
        <div className="flex items-center justify-center gap-4 pt-2">
          <button
            onClick={() => navigate("/jobs")}
            className="text-xs text-muted-foreground hover:text-foreground transition-colors"
          >
            Browse jobs
          </button>
          <span className="text-border">·</span>
          <button
            onClick={() => navigate("/companies")}
            className="text-xs text-muted-foreground hover:text-foreground transition-colors"
          >
            Companies
          </button>
          <span className="text-border">·</span>

          <a
            href="mailto:hello@bahaara.com"
            className="text-xs text-muted-foreground hover:text-foreground transition-colors"
          >
            Contact support
          </a>
        </div>
      </div>
    </div>
  );
};

export default ErrorPage;
