import { useRef, useState, type ChangeEvent } from "react";
import { cn } from "../../lib/utils";
import { FiFile, FiX } from "react-icons/fi";

type AcceptType = "image" | "pdf";

interface FileInputProps {
  label: string;
  parentClassName?: string;
  accept?: AcceptType;
  value?: File | null;
  onChange?: (file: File | null) => void;
  onBlur?: () => void;
  error?: { message?: string };
}

const acceptMap: Record<AcceptType, { mime: string; label: string }> = {
  image: {
    mime: "image/jpeg, image/jpg, image/png, image/webp",
    label: "JPEG, JPG, PNG or WEBP (MAX. 800x400px)",
  },
  pdf: { mime: "application/pdf", label: "PDF only" },
};

const FileInput = ({
  label,
  parentClassName,
  accept = "image",
  value,
  onChange,
  onBlur,
  error,
}: FileInputProps) => {
  const [preview, setPreview] = useState<string | null>(
    value instanceof File ? URL.createObjectURL(value) : null,
  );
  const [isDragging, setIsDragging] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleFile = (file: File | null) => {
    if (!file) {
      return;
    }

    if (accept === "image" && preview) {
      URL.revokeObjectURL(preview);
    }

    if (accept === "image") {
      setPreview(URL.createObjectURL(file));
    }

    onChange?.(file);
  };

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    handleFile(e.target.files?.[0] ?? null);
  };

  const handleDrop = (e: React.DragEvent<HTMLLabelElement>) => {
    e.preventDefault();
    setIsDragging(false);
    handleFile(e.dataTransfer.files?.[0] ?? null);
  };

  const handleDragOver = (e: React.DragEvent<HTMLLabelElement>) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => setIsDragging(false);

  const handleRemove = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();

    setPreview(null);
    onChange?.(null);
    if (inputRef.current) {
      inputRef.current.value = "";
    }
  };

  return (
    <div className={cn("flex flex-col w-full", parentClassName)}>
      <h1 className="text-sm font-medium text-foreground mb-2">{label}</h1>
      <div className={cn(`flex items-center justify-center w-full`)}>
        <label
          htmlFor="dropzone-file"
          onDrop={handleDrop}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onBlur={onBlur}
          className={cn(
            `flex flex-col items-center justify-center w-full h-64 bg-background border border-dashed border-default-strong border-text/20 rounded-md cursor-pointer hover:bg-text/5 transition duration-200 hover:border-primary`,
            isDragging
              ? "border-primary bg-text/5"
              : "border-text/20 hover:bg-text/5 hover:border-primary",
            error && "border-red-500",
          )}
        >
          {/* image preview */}
          {accept === "image" && preview ? (
            <div className="relative w-full h-full">
              <img
                src={preview}
                alt="preview"
                className="w-full h-full object-contain rounded-md"
              />
              {/* SVG overlay with circle cutout */}
              <svg
                className="absolute inset-0 w-full h-full"
                xmlns="http://www.w3.org/2000/svg"
              >
                <defs>
                  <mask id="circle-mask">
                    <rect width="100%" height="100%" fill="white" />
                    <circle cx="50%" cy="50%" r="64" fill="black" />
                  </mask>
                </defs>
                {/* gray overlay with hole */}
                <rect
                  width="100%"
                  height="100%"
                  fill="rgba(0,0,0,0.5)"
                  mask="url(#circle-mask)"
                />
                {/* circle border */}
                <circle
                  cx="50%"
                  cy="50%"
                  r="64"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  className="text-primary"
                />
              </svg>
              <button
                onClick={handleRemove}
                className="absolute top-2 right-2 bg-background/80 text-text rounded-full p-1 hover:bg-background transition duration-200"
              >
                <FiX size={16} />
              </button>
            </div>
          ) : accept === "pdf" && value ? (
            // pdf preview
            <div className="flex flex-col items-center gap-2">
              <FiFile size={32} className="text-primary" />
              <p className="text-sm font-semibold text-text">{value.name}</p>
              <button
                onClick={handleRemove}
                className="text-xs text-red-500 hover:underline"
              >
                Remove
              </button>
            </div>
          ) : (
            // default empty state
            <div className="flex flex-col items-center justify-center text-body pt-5 pb-6">
              <svg
                className="w-8 h-8 mb-4"
                aria-hidden="true"
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
              >
                <path
                  stroke="currentColor"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M15 17h3a3 3 0 0 0 0-6h-.025a5.56 5.56 0 0 0 .025-.5A5.5 5.5 0 0 0 7.207 9.021C7.137 9.017 7.071 9 7 9a4 4 0 1 0 0 8h2.167M12 19v-9m0 0-2 2m2-2 2 2"
                />
              </svg>
              <p className="mb-2 text-sm">
                <span className="font-semibold">Click to upload</span> or drag
                and drop
              </p>
              <p className="text-xs">{acceptMap[accept].label}</p>
            </div>
          )}
          <input
            ref={inputRef}
            id="dropzone-file"
            type="file"
            accept={acceptMap[accept].mime}
            className="hidden"
            onChange={handleChange}
          />
        </label>
      </div>
      {error && (
        <span className="text-red-500 text-sm mt-1">{error.message}</span>
      )}
    </div>
  );
};

export default FileInput;
