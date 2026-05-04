import { cn } from "@/lib/utils";
import type { IconType } from "react-icons/lib";

interface CompanyContactDetailProps {
  icon: IconType;
  value: string | null | undefined;
  asHerf?: boolean;
}

const CompanyContactDetail = ({
  icon: Icon,
  value,
  asHerf = false,
}: CompanyContactDetailProps) => {
  return (
    <div className="flex items-center gap-2.5">
      <Icon size={14} />
      {asHerf ? (
        <a
          href={value ? value : "/error"}
          className={cn(
            "text-sm font-medium",
            value
              ? "hover:underline hover:text-primary cursor-pointer"
              : "text-muted-foreground cursor-default",
          )}
        >
          {value || "Not provided"}
        </a>
      ) : (
        <span
          className={cn(
            "text-sm font-medium",
            !value && "text-muted-foreground",
          )}
        >
          {value || "Not provided"}
        </span>
      )}
    </div>
  );
};

export default CompanyContactDetail;
