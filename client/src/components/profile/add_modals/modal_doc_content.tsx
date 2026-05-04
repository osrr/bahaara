import FileInput from "@/components/inputs/file_input";
import RenderField from "@/components/inputs/render_field";
import { Button } from "@/components/ui/button";
import { Field, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { COUNTRY_OPTIONS } from "@/constants";
import { useCreateProfileDoc } from "@/hooks/profile/use_profile_docs";
import { dispatchEscapeKey } from "@/lib/utils";
import type { FieldConfig } from "@/types";
import { zodResolver } from "@hookform/resolvers/zod";
import { useContext, useRef, useState, type Ref } from "react";
import { Controller, useForm } from "react-hook-form";
import toast from "react-hot-toast";
import * as z from "zod";
import { DialogContainerContext } from "../profile_section";
import DocumentInput from "@/components/inputs/document_input";

const DocSchema = z.object({
  type: z.string().min(1, { error: "Please select document type" }),
  documentNumber: z.coerce
    .string()
    .min(1, { error: "Must provide a document number" }),
  issuingCountry: z.string().min(1, { error: "Please select issuing country" }),
  issuingAuthority: z.string().optional(),
  issueDate: z.coerce
    .date()
    .min(new Date("1900-01-01"), { error: "Invalid date" })
    .optional(),
  expiryDate: z.coerce.date().min(new Date("1900-01-01")).optional(),
  documentUrl: z.string().optional(),
});

type DocFormData = z.infer<typeof DocSchema>;

const typeOptions = [
  { value: "PASSPORT", label: "Passport" },
  { value: "SEAMANS_BOOK", label: "Seamans Book" },
  { value: "SID", label: "SID" },
];
const fieldConfig: Record<keyof DocFormData, FieldConfig | null> = {
  type: {
    label: "Type",
    type: "select",
    options: typeOptions,
  },
  documentNumber: {
    label: "Document Number",
    type: "input",
    inputType: "number",
  },
  issuingCountry: {
    label: "Issuing Country",
    type: "select",
    options: COUNTRY_OPTIONS,
  },
  issuingAuthority: {
    label: "Issuing Authority",
    type: "input",
  },
  issueDate: {
    label: "Issue Date",
    type: "date",
    dateLimit: { type: "past" },
  },
  expiryDate: {
    label: "Expiry Date",
    type: "date",
    dateLimit: { type: "after", fieldKey: "issueDate" },
  },
  documentUrl: null,
};

interface ModalDocContentProps {
  formId: string;
  profileId: string;
}

const ModalDocContent = ({ formId, profileId }: ModalDocContentProps) => {
  const isSavingRef = useRef(false);
  const comboboxContainer = useContext(DialogContainerContext);
  const { mutate: createDoc, isPending } = useCreateProfileDoc(profileId);
  const { handleSubmit, control } = useForm({
    resolver: zodResolver(DocSchema),
    shouldUnregister: false,
    defaultValues: {
      type: "",
      documentNumber: "",
      issuingCountry: "",
      issuingAuthority: "",
      issueDate: "",
      expiryDate: "",
      documentUrl: "",
    },
  });

  const onSubmit = (data: DocFormData) => {
    isSavingRef.current = true;
    createDoc(
      { ...data },
      {
        onSuccess: () => {
          dispatchEscapeKey();
          toast.success("Added a new document");
        },
        onError: () => {
          isSavingRef.current = false;
          toast.error("Failed to add document");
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
      />
      {(Object.keys(DocSchema.shape) as (keyof DocFormData)[])
        .filter((field) => fieldConfig[field] !== null)
        .map((field) => (
          <RenderField
            key={field}
            fieldKey={field}
            control={control}
            config={fieldConfig[field]!}
            comboboxContainer={comboboxContainer}
          />
        ))}
      <Button disabled={isPending} className="w-full">
        {isPending ? "Adding..." : "Add Document"}
      </Button>
    </form>
  );
};

export default ModalDocContent;
