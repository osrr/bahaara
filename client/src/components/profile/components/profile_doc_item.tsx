import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useDeleteProfileDoc } from "@/hooks/profile/use_profile_docs";
import type { ProfileDocument } from "@/types";
import { format } from "date-fns";
import { Eye, EyeOff, Trash } from "lucide-react";
import { useState } from "react";
import toast from "react-hot-toast";
import countries from "country-list";
import { useDeleteFileMutation } from "@/hooks/use_upload";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import DocumentViewer from "../document_viewer";

interface ProfileDocItemProps {
  document: ProfileDocument;
  isOwner: boolean;
}

const ProfileDocItem = ({ document: doc, isOwner }: ProfileDocItemProps) => {
  const { mutate: deleteDoc, isPending } = useDeleteProfileDoc(
    doc.id,
    doc.profileId,
  );
  const { mutate: deleteFile, isPending: isDeletingFile } =
    useDeleteFileMutation("maritime-vault");

  const isDeleting = isDeletingFile || isPending;

  const [show, setShow] = useState(false);

  const handleDelete = () => {
    const performDbDelete = () => {
      deleteDoc(
        {},
        {
          onSuccess: () => toast.success("Deleted document"),

          onError: () => toast.error("Failed to delete document"),
        },
      );
    };
    if (doc.documentUrl) {
      deleteFile(doc.documentUrl, {
        onSuccess: () => {
          performDbDelete();
        },

        onError: () => {
          toast.error("Failed");
        },
      });
    } else {
      performDbDelete();
    }
  };

  const isPdf = doc.documentUrl?.endsWith(".pdf");

  return (
    <Accordion
      type="single"
      collapsible
      className="border border-border rounded-xl overflow-hidden min-h-fit"
    >
      <AccordionItem value={doc.id} className="border-0">
        <AccordionTrigger className="px-4 py-3 hover:no-underline hover:bg-muted/30 [&>svg]:shrink-0 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <span>
              {doc.type.split("_").join(" ").charAt(0).toUpperCase() +
                doc.type.split("_").join(" ").slice(1).toLowerCase()}
            </span>
            {doc.isVerified ? (
              <Badge variant={"emerald"}>Verified</Badge>
            ) : (
              <Badge variant={"warning"}>Not Verified</Badge>
            )}
          </div>
        </AccordionTrigger>
        <AccordionContent className="px-4 pb-4 border-t border-border min-h-fit">
          <div className="space-y-4 pt-3">
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {[
                {
                  label: "Name",
                  value:
                    doc.type.split("_").join(" ").charAt(0).toUpperCase() +
                    doc.type.split("_").join(" ").slice(1).toLowerCase(),
                },
                { label: "Document Number", value: doc.documentNumber },
                { label: "Issued By", value: doc.issuingAuthority },
              ].map(({ label, value }) => (
                <div
                  key={label}
                  className="relative bg-muted/80 rounded-lg p-2.5"
                >
                  <p className="text-xs text-muted-foreground mb-1.5">
                    {label}
                  </p>
                  {label === "Document Number" && isOwner && (
                    <Button
                      onClick={() => setShow((prev) => !prev)}
                      variant={"ghost"}
                      size={"icon-sm"}
                      className="absolute top-0 right-2"
                    >
                      {show ? <Eye /> : <EyeOff />}
                    </Button>
                  )}
                  {label === "Document Number" ? (
                    <p className="text-sm font-medium">
                      {isOwner
                        ? value
                          ? show
                            ? value
                            : value?.replace(value, "**********")
                          : "-"
                        : "************"}
                    </p>
                  ) : (
                    <p className="text-sm font-medium">{value ? value : "-"}</p>
                  )}
                </div>
              ))}
            </div>
            {/* dates */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {[
                {
                  label: "Issuing Country",
                  value: countries.getName(doc.issuingCountry),
                },
                {
                  label: "Issued At",
                  value: doc.issueDate && format(doc.issueDate, "dd/MM/yyyy"),
                },
                {
                  label: "Expires At",
                  value: doc.expiryDate && format(doc.expiryDate, "dd/MM/yyyy"),
                },
              ].map(({ label, value }) => (
                <div key={label} className="bg-muted/80 rounded-lg p-2.5">
                  <p className="text-xs text-muted-foreground mb-0.5">
                    {label}
                  </p>
                  <p className="text-sm font-medium">{value ? value : "-"}</p>
                </div>
              ))}
            </div>
          </div>
          {isOwner && (
            <div className="flex justify-end mt-2">
              <Button
                variant={"ghost"}
                size={"sm"}
                onClick={handleDelete}
                disabled={isDeleting}
                className="text-xs text-destructive hover:text-destructive gap-1"
              >
                <Trash className="w-3.5 h-3.5" />
                {isDeleting ? "Deleting..." : "Delete"}
              </Button>
              {doc.documentUrl && <DocumentViewer url={doc.documentUrl} />}
            </div>
          )}
        </AccordionContent>
      </AccordionItem>
    </Accordion>
  );
};

export default ProfileDocItem;
