import type { Certificate } from "../../../types";
import { getCertificateLabel } from "../../../lib/utils";
import { useDeleteProfileCertificate } from "@/hooks/profile/use_profile_certificates";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import toast from "react-hot-toast";
import { format } from "date-fns";
import { Button } from "@/components/ui/button";
import { Eye, EyeOff, Trash } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { useState } from "react";
import DocumentViewer from "../document_viewer";

interface ProfileCertificateItemProps {
  certificate: Certificate;
  isOwner: boolean;
}

const ProfileCertificateItem = ({
  certificate: cert,
  isOwner,
}: ProfileCertificateItemProps) => {
  const [show, setShow] = useState(false);
  const { mutate: deleteCertificate, isPending } = useDeleteProfileCertificate(
    cert.id,
    cert.profileId,
  );

  const handleDelete = () => {
    deleteCertificate(
      {},
      {
        onSuccess: () => {
          toast.success("Certificate deleted");
        },

        onError: () => {
          toast.error("Failed to delete certificate");
        },
      },
    );
  };

  return (
    <Accordion
      type="single"
      collapsible
      className="border border-border rounded-xl overflow-hidden min-h-fit"
    >
      <AccordionItem value={cert.id} className="border-0">
        <AccordionTrigger className="px-4 py-3 hover:no-underline hover:bg-muted/30 [&>svg]:shrink-0 flex items-center gap-4">
          <span>{getCertificateLabel(cert.name)}</span>
          {cert.isVerified ? (
            <Badge variant={"emerald"}>Verified</Badge>
          ) : (
            <Badge variant={"warning"}>Not Verified</Badge>
          )}
        </AccordionTrigger>
        <AccordionContent className="px-4 pb-4 border-t border-border min-h-fit">
          <div className="space-y-4 pt-3">
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {[
                { label: "Name", value: getCertificateLabel(cert.name) },
                { label: "Certificate Number", value: cert.certificateNumber },
                { label: "Issued By", value: cert.issuedBy },
              ].map(({ label, value }) => (
                <div
                  key={label}
                  className="relative bg-muted/80 rounded-lg p-2.5"
                >
                  <p className="text-xs text-muted-foreground mb-1.5">
                    {label}
                  </p>
                  {label === "Certificate Number" && isOwner && (
                    <Button
                      onClick={() => setShow((prev) => !prev)}
                      variant={"ghost"}
                      size={"icon-sm"}
                      className="absolute top-0 right-2"
                    >
                      {show ? <Eye /> : <EyeOff />}
                    </Button>
                  )}
                  {label === "Certificate Number" ? (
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
                { label: "Issuing Country", value: cert.issuingCountry },
                {
                  label: "Issued At",
                  value: cert.issuedAt && format(cert.issuedAt, "dd/MM/yyyy"),
                },
                {
                  label: "Expires At",
                  value: cert.expiresAt && format(cert.expiresAt, "dd/MM/yyyy"),
                },
              ].map(({ label, value }) => (
                <div key={label} className="bg-muted/80 rounded-lg p-2.5">
                  <p className="text-xs text-muted-foreground mb-0.5">
                    {label}
                  </p>
                  <p className="text-sm font-medium">
                    {value ? getCertificateLabel(value) : "-"}
                  </p>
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
                disabled={isPending}
                className="text-xs text-destructive hover:text-destructive gap-1"
              >
                <Trash className="w-3.5 h-3.5" />
                Delete
              </Button>
              {cert.documentUrl && <DocumentViewer url={cert.documentUrl} />}
            </div>
          )}
          {/* <table className="w-full text-sm text-left text-text">
            <thead className="text-text/60">
              <tr>
                <th className="text-xs">Name</th>
                <th className="text-xs">Issued By</th>
                <th className="text-xs">Issued At</th>
                <th className="text-xs">Expires At</th>
                {profile_userId === userId && (
                  <th>
                    <DropdownMenu>
                      <DropdownMenuTrigger>
                        <Ellipsis size={"14px"} />
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuLabel>Education Actions</DropdownMenuLabel>
                        <DropdownMenuItem
                          variant="destructive"
                          onClick={handleDelete}
                        >
                          <Trash />
                          Delete
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </th>
                )}
              </tr>
            </thead>
            <tbody>
              <tr>
                <th>{getCertificateLabel(cert.name)}</th>
                <td>{cert.issuedBy ?? "-"}</td>
                <td>{cert.issuedAt ? formatDate(cert.issuedAt) : "-"}</td>
                <td>{cert.expiresAt ? formatDate(cert.expiresAt) : "-"}</td>
              </tr>
            </tbody>
          </table> */}
        </AccordionContent>
      </AccordionItem>
    </Accordion>
  );
};

export default ProfileCertificateItem;
