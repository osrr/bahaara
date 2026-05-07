import { Controller, useForm, type FieldError } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import Input from "../../inputs/input";
import axios from "axios";
import toast from "react-hot-toast";
import type { Certificate, FieldConfig } from "../../../types";
import { CERTIFICATES } from "@/data/certificates";
import RenderField from "@/components/inputs/render_field";
import { useCreateProfileCertificate } from "@/hooks/profile/use_profile_certificates";
import { Button } from "@/components/ui/button";
import { dispatchEscapeKey } from "@/lib/utils";
import { useContext, useRef, useState } from "react";
import { DialogContainerContext } from "../profile_section";
import DocumentInput from "@/components/inputs/document_input";
import { COUNTRY_OPTIONS } from "@/constants";

const CertSchema = z.object({
  name: z.string(),
  certificateNumber: z.string(),
  issuingCountry: z.string().optional(),
  issuedBy: z.string().optional(),
  issuedAt: z.coerce
    .date()
    .min(new Date("1900-01-01"), { error: "Invalid date" })
    .optional(),
  expiresAt: z.coerce.date().min(new Date("1900-01-01")).optional(),
  documentUrl: z.string().optional(),
});

type CertFormData = z.infer<typeof CertSchema>;

const fieldConfig: Record<keyof CertFormData, FieldConfig | null> = {
  name: {
    label: "Name",
    type: "select",
    options: CERTIFICATES,
  },
  certificateNumber: {
    label: "Certificate Number",
    type: "input",
  },
  issuingCountry: {
    label: "Issuing Country",
    type: "select",
    options: COUNTRY_OPTIONS,
  },
  issuedBy: {
    label: "Issued By",
    type: "input",
  },
  issuedAt: {
    label: "Issued At",
    type: "date",
    dateLimit: { type: "past" },
  },
  expiresAt: {
    label: "Expires At",
    type: "date",
    dateLimit: { type: "after", fieldKey: "issuedAt" },
  },
  documentUrl: null,
};

interface ModalCertContentProps {
  formId: string;
  profileId: string;
}

const ModalCertContent = ({ formId, profileId }: ModalCertContentProps) => {
  const isSavingRef = useRef(false);
  const comboboxContainerRef = useContext(DialogContainerContext);
  const [documentUrl, setDocumentUrl] = useState<string | undefined>(undefined);
  const { mutate: createCert, isPending } =
    useCreateProfileCertificate(profileId);
  const { handleSubmit, control, watch } = useForm({
    resolver: zodResolver(CertSchema),
    shouldUnregister: false,
    defaultValues: {
      name: "",
      issuedBy: "",
      issuedAt: undefined,
      expiresAt: undefined,
      documentUrl: "",
    },
  });

  const onSubmit = (data: CertFormData) => {
    isSavingRef.current = true;
    createCert(
      { ...data },
      {
        onSuccess: () => {
          dispatchEscapeKey();
          toast.success("Added a new certificate");
        },

        onError: () => {
          isSavingRef.current = false;
          toast.error("Failed to add certificate");
        },
      },
    );
  };

  return (
    <form
      id={formId}
      onSubmit={handleSubmit(onSubmit)}
      className="flex flex-col items-center justify-center gap-4"
    >
      <DocumentInput
        control={control}
        name="documentUrl"
        isSavingRef={isSavingRef}
        // getKey={setDocumentUrl}
      />
      {(Object.keys(CertSchema.shape) as (keyof CertFormData)[])
        .filter((field) => fieldConfig[field] !== null)
        .map((field) => (
          <RenderField
            key={field}
            fieldKey={field}
            control={control}
            config={fieldConfig[field]!}
            comboboxContainer={comboboxContainerRef}
          />
        ))}
      <Button disabled={isPending} className="w-full">
        Add
      </Button>
    </form>
  );
};

export default ModalCertContent;
