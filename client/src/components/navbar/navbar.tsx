import { NavLink, useNavigate } from "react-router";
import { useAuth, useLogout, useMe } from "../../hooks/use_auth";
import ExNavLink from "./nav_link";
import { useEffect, useState } from "react";
import type { LinkType } from "../../types";
import { AnimatePresence, motion, type Transition } from "motion/react";
import { HiMenu } from "react-icons/hi";
import { FiX } from "react-icons/fi";
import UserMenu from "./user_menu";
import LangSwitch from "./lang_switch";
import AuthModal from "../auth/auth_modal";
import { useTranslation } from "react-i18next";
import { Button } from "../ui/button";
import { LogOut, Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";
import Loader from "../loader";
import NotificationMenu from "../notification/notification_menu";
import { queryClient } from "@/query_client";

// const menuLinks: LinkType[] = [
//   { to: "/", title: "Browse jobs" },
//   { to: "/", title: "Browse companies" },
//   { to: "/", title: "Countries" },
//   { to: "/", title: "About" },
//   { to: "/", title: "Help" },
//   { to: "/terms", title: "Terms" },
//   { to: "/privacy", title: "Privacy" },
//   { to: "/cookies", title: "Cookies" },
// ];

const links = [
  { to: "/jobs", title: "Jobs" },
  { to: "/companies", title: "Companies" },
  { to: "/seafarers", title: "Seafarers" },
  { to: "/vessels", title: "Vessels" },
];

const Navbar = () => {
  const { t } = useTranslation();
  // const { user, isEmployer, logOut } = useAuth();
  const { data: me } = useMe();
  const { mutate: logOut, isPending } = useLogout();
  const [isOpen, setIsOpen] = useState(false);
  const navigate = useNavigate();

  const user = me?.user;
  const isEmployer = me?.isEmployer;
  // const { data: me } = useMe();

  // useEffect(() => {
  //   console.log("MEEEE: ", me);
  // }, [me]);

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "auto";
    return () => {
      document.body.style.overflow = "auto";
    };
  }, [isOpen]);

  // if (isLoading) return <Loader />;

  return (
    <>
      <nav className="bg-background w-full px-4 h-14 flex items-center justify-between border-b border-border sticky top-0 z-50">
        {/* Left — logo + links */}
        <div className="flex items-center gap-6">
          <NavLink
            to="/"
            className="text-primary text-lg font-bold tracking-tight"
          >
            Bahaara
          </NavLink>
          <div className="hidden md:flex items-center gap-1">
            {links.map((link) => (
              <ExNavLink key={link.to} to={link.to}>
                {link.title}
              </ExNavLink>
            ))}
          </div>
        </div>

        {/* Right — actions */}
        <div className="hidden md:flex items-center gap-2">
          {me?.user ? (
            <>
              {isEmployer && (
                <Button
                  size="sm"
                  onClick={() => navigate(`/jobs/post/${me.user.companyId}`)}
                >
                  Post job
                </Button>
              )}
              <LangSwitch />
              <NotificationMenu />
              <UserMenu userId={me.user.id} />
            </>
          ) : (
            <>
              <LangSwitch />
              <AuthModal />
            </>
          )}
        </div>

        {/* Mobile hamburger */}
        <button
          className="md:hidden flex items-center justify-center w-8 h-8 rounded-md hover:bg-muted transition-colors"
          onClick={() => setIsOpen((prev) => !prev)}
        >
          <motion.div
            animate={{ rotate: isOpen ? 90 : 0 }}
            transition={{ duration: 0.2, type: "spring" }}
          >
            {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </motion.div>
        </button>
      </nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.15 }}
            className="md:hidden fixed top-14 left-0 right-0 bottom-0 bg-background z-40 flex flex-col border-t border-border"
          >
            {/* Nav links */}
            <div className="flex flex-col p-3 gap-1">
              {links.map((link) => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  onClick={() => setIsOpen(false)}
                  className={({ isActive }) =>
                    cn(
                      "px-3 py-2.5 rounded-lg text-sm font-medium transition-colors",
                      isActive
                        ? "bg-primary/10 text-primary"
                        : "text-foreground hover:bg-muted",
                    )
                  }
                >
                  {link.title}
                </NavLink>
              ))}
            </div>

            {/* Bottom section */}
            <div className="mt-auto border-t border-border p-4 space-y-3">
              {user ? (
                <>
                  <div
                    className="flex items-center gap-3 p-3 rounded-xl border border-border cursor-pointer hover:bg-muted transition-colors"
                    onClick={() => {
                      navigate(
                        isEmployer
                          ? `/companies/${user.companyId}`
                          : `/profile/${user.profileId}`,
                      );
                      setIsOpen(false);
                    }}
                  >
                    <div className="w-9 h-9 rounded-lg bg-primary/10 flex items-center justify-center text-primary text-sm font-semibold shrink-0">
                      {user.email.slice(0, 2).toUpperCase()}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium truncate">
                        {user.email}
                      </p>
                      <p className="text-xs text-muted-foreground capitalize">
                        {isEmployer ? "Employer" : "Seafarer"}
                      </p>
                    </div>
                  </div>
                  {isEmployer && (
                    <Button
                      className="w-full"
                      size="sm"
                      onClick={() => {
                        navigate(`/jobs/post/${user.id}`);
                        setIsOpen(false);
                      }}
                    >
                      Post job
                    </Button>
                  )}
                  <div className="flex items-center justify-between">
                    <LangSwitch />
                    <Button
                      variant="ghost"
                      size="sm"
                      className="text-destructive hover:text-destructive gap-2"
                      onClick={() =>
                        logOut(
                          {},
                          {
                            onSuccess: () => {
                              queryClient.clear();
                              navigate(0);
                            },
                          },
                        )
                      }
                      disabled={isPending}
                    >
                      <LogOut className="w-4 h-4" />
                      Sign out
                    </Button>
                  </div>
                </>
              ) : (
                <div className="space-y-2">
                  <LangSwitch />
                  <AuthModal variant="mobile" />
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

const transition: Transition = {
  duration: 0.4,
  ease: [0, 0.71, 0.2, 1.01],
};

export default Navbar;
