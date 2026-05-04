import { cn } from "@/lib/utils";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "../ui/dialog";
import { Tabs, TabsList, TabsTrigger } from "../ui/tabs";
import SignInTab from "./sign_in_tab";
import SignUpTab from "./sign_up_tab";
import { useState } from "react";
import { Separator } from "../ui/separator";
import { useTranslation } from "react-i18next";
import { Button } from "../ui/button";
import { Lock } from "lucide-react";

type AuthTabs = "sign-in" | "sign-up";
type Variant = "mobile" | "default" | "inline";
interface AuthModalProps {
  variant?: Variant;
}

const AuthModal = ({ variant = "default" }: AuthModalProps) => {
  const { t } = useTranslation();
  const [defaultTab, setDefaultTab] = useState<AuthTabs>("sign-in");

  return (
    <Dialog>
      {variant === "default" && (
        <div className="flex items-center gap-2">
          <DialogTrigger asChild>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setDefaultTab("sign-in")}
            >
              Sign in
            </Button>
          </DialogTrigger>
          <DialogTrigger asChild>
            <Button size="sm" onClick={() => setDefaultTab("sign-up")}>
              Create account
            </Button>
          </DialogTrigger>
        </div>
      )}

      {variant === "mobile" && (
        <div className="flex flex-col gap-2 w-full">
          <DialogTrigger asChild>
            <Button className="w-full" onClick={() => setDefaultTab("sign-in")}>
              Sign in
            </Button>
          </DialogTrigger>
          <DialogTrigger asChild>
            <Button
              variant="outline"
              className="w-full"
              onClick={() => setDefaultTab("sign-up")}
            >
              Create account
            </Button>
          </DialogTrigger>
        </div>
      )}

      {variant === "inline" && (
        <div className="flex flex-col items-center gap-3 p-6 border border-border rounded-2xl text-center bg-muted/20">
          <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
            <Lock className="w-5 h-5 text-primary" />
          </div>
          <div>
            <p className="text-sm font-medium">Sign in to continue</p>
            <p className="text-xs text-muted-foreground mt-0.5">
              You need an account to apply for this position
            </p>
          </div>
          <div className="flex gap-2 w-full">
            <DialogTrigger asChild>
              <Button
                className="flex-1"
                size="sm"
                onClick={() => setDefaultTab("sign-in")}
              >
                Sign in
              </Button>
            </DialogTrigger>
            <DialogTrigger asChild>
              <Button
                variant="outline"
                className="flex-1"
                size="sm"
                onClick={() => setDefaultTab("sign-up")}
              >
                Create account
              </Button>
            </DialogTrigger>
          </div>
        </div>
      )}

      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="text-xl font-semibold text-primary">
            {t("auth.header")}
          </DialogTitle>
          <DialogDescription>{t("auth.desc")}</DialogDescription>
        </DialogHeader>
        <Tabs defaultValue={defaultTab} className="mt-1">
          <TabsList className="w-full">
            <TabsTrigger value="sign-in" className="flex-1">
              {t("auth.tabs.sign_in")}
            </TabsTrigger>
            <TabsTrigger value="sign-up" className="flex-1">
              {t("auth.tabs.sign_up")}
            </TabsTrigger>
          </TabsList>
          <SignInTab />
          <SignUpTab />
        </Tabs>
      </DialogContent>
    </Dialog>
  );
};

export default AuthModal;
