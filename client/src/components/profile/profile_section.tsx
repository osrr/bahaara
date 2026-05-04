import { Plus } from "lucide-react";
import { Button } from "../ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "../ui/dialog";
import { createContext, useState } from "react";

interface ProfileSectionProps {
  title: string;
  isAuth: boolean;
  onAdd?: () => void;
  isEmpty?: boolean;
  emptyMessage?: string;
  children: React.ReactNode;
  dialogContent?: React.ReactNode;
  dialogTitle?: string;
  dialogDescription?: string;
}

export const DialogContainerContext = createContext<HTMLDivElement | null>(
  null,
);

const ProfileSection = ({
  title,
  isAuth,
  isEmpty,
  emptyMessage,
  children,
  dialogContent,
  dialogTitle,
  dialogDescription,
}: ProfileSectionProps) => {
  const [container, setContainer] = useState<HTMLDivElement | null>(null);

  return (
    <div className="border border-border rounded-2xl bg-background">
      <div className="flex items-center justify-between px-5 py-4 border-b border-border">
        <h2 className="text-sm font-semibold">{title}</h2>
        {isAuth && dialogContent && (
          <DialogContainerContext.Provider value={container}>
            <Dialog>
              <DialogTrigger asChild>
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-7 w-7 text-muted-foreground hover:text-foreground"
                >
                  <Plus className="w-4 h-4" />
                </Button>
              </DialogTrigger>
              <DialogContent className="" ref={setContainer}>
                <DialogHeader>
                  <DialogTitle>{dialogTitle}</DialogTitle>
                  <DialogDescription>{dialogDescription}</DialogDescription>
                </DialogHeader>
                {dialogContent}
              </DialogContent>
            </Dialog>
          </DialogContainerContext.Provider>
        )}
      </div>
      <div className="px-5 py-4">
        {isEmpty ? (
          <p className="text-sm text-muted-foreground text-center py-4">
            {emptyMessage ?? "Nothing added yet"}
          </p>
        ) : (
          children
        )}
      </div>
    </div>
  );
};

export default ProfileSection;
