import { NavLink } from "react-router";
import { cn } from "../../lib/utils";

type NavLinkProps = React.ComponentProps<typeof NavLink> & {
  children: React.ReactNode;
  className?: string;
};

const ExNavLink = ({ children, className, ...rest }: NavLinkProps) => {
  return (
    <NavLink
      className={({ isActive }) =>
        cn(
          "px-3 py-1.5 rounded-md text-sm font-medium transition-colors",
          isActive
            ? "text-primary bg-primary/10"
            : "text-muted-foreground hover:text-foreground hover:bg-muted",
          className,
        )
      }
      {...rest}
    >
      {children}
    </NavLink>
  );
};
export default ExNavLink;
