import { useEffect, useRef, useState } from "react";
import { Field, FieldDescription, FieldLabel } from "../ui/field";
import { Input } from "../ui/input";
import { useController, type Control } from "react-hook-form";
import { useDeleteFileMutation, useUploadMutation } from "@/hooks/use_upload";
import toast from "react-hot-toast";
import { X } from "lucide-react";

const MAX_FILE_SIZE = 2 * 1024 * 1024; // 2MB

interface DocumentInputProps {
  control: Control<any>;
  name: string;
  isSavingRef: React.RefObject<boolean>;
  // getKey?: (key: string) => void;
}

const DocumentInput = ({ control, name, isSavingRef }: DocumentInputProps) => {
  const {
    field: { value, onChange },
  } = useController({ name, control });
  const { mutate: upload, isPending } = useUploadMutation();
  const { mutate: deleteFile } = useDeleteFileMutation("maritime-vault");

  const uploadedKeyRef = useRef<string | null>(null);

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.size > MAX_FILE_SIZE) {
      toast.error("File is too large. Max size is 2MB.");
      e.target.value = "";
      return;
    }

    upload(file, {
      onSuccess: (key) => {
        uploadedKeyRef.current = key;
        onChange(key);
        toast.success("File uploaded");
      },

      onError: () => toast.error("Upload failed."),
    });
  };

  // const isSubmitted = control._formState.isSubmitSuccessful;
  const valueRef = useRef(value);
  useEffect(() => {
    valueRef.current = value;
  }, [value]);

  useEffect(() => {
    return () => {
      if (uploadedKeyRef.current && !isSavingRef.current) {
        console.log("Cleanup: Deleting orphaned file", uploadedKeyRef.current);
        deleteFile(uploadedKeyRef.current);
      }
    };
  }, []);

  return (
    <>
      <Field>
        <FieldLabel>Upload Document</FieldLabel>
        <FieldDescription>Max document size 2MB</FieldDescription>
        <Input
          type="file"
          accept="application/pdf, image/*"
          placeholder="Choose a document"
          onChange={handleFileChange}
          disabled={isPending}
          className="cursor-pointer"
        />
        {isPending && (
          <p className="text-xs text-muted-foreground mt-1">Uploading file</p>
        )}
        {value && !isPending && (
          <div className="w-full bg-emerald-100 py-1.5 px-3 mt-2 rounded-md border border-emerald-200 text-emerald-600 text-sm flex items-center justify-between">
            <span>Document ready</span>
            <button
              type="button"
              onClick={() => {
                deleteFile(value);
                onChange("");
              }}
              className="text-emerald-800 font-bold"
            >
              <X />
            </button>
          </div>
        )}
      </Field>
    </>
  );
};

export default DocumentInput;
