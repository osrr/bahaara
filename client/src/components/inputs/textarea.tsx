import { type TextareaHTMLAttributes } from "react";
import type { FieldError } from "react-hook-form";
import type { IconType } from "react-icons/lib";

interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  desc?: string;
  icon?: IconType | null;
  error?: FieldError;
  parentClass?: string;
  labelClass?: string;
  inputClass?: string;
  errorClass?: string;
  count?: number;
  maxCount?: number;
}

const Textarea = ({
  label,
  desc,
  icon: Icon,
  error,
  parentClass,
  labelClass,
  inputClass,
  errorClass,
  count,
  maxCount,
  ...rest
}: TextareaProps) => {
  return (
    <div className="flex flex-col items-start gap-2 w-full min-w-full">
      <label htmlFor="" className="text-md font-semibold text-text">
        {label}
      </label>
      {desc && <p className="text-sm text-text/80 text-balance">{desc}</p>}
      <div className="relative w-full min-w-full flex-1 border border-text/20 rounded-md px-2 focus-within:border-primary transition duration-200">
        <textarea
          className="w-full p-4 outline-none border-none focus:outline-none focus:border-none"
          rows={5}
          spellCheck
          {...rest}
        ></textarea>
        {count !== undefined && (
          <p className="absolute text-sm bottom-5 right-5 font-medium text-text/50">
            {count}
            {maxCount && `/ ${maxCount}`}
          </p>
        )}
      </div>
      {error && <p className="text-sm text-red-500">{error.message}</p>}
    </div>
  );
};

export default Textarea;
