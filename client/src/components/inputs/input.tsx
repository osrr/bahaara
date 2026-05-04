import type { InputHTMLAttributes } from "react";
import { cn } from "../../lib/utils";
import type { FieldError } from "react-hook-form";
import type { IconType } from "react-icons/lib";

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  htmlName?: string;
  label?: string;
  icon?: IconType | null;
  error?: FieldError;
  parentClass?: string;
  labelClass?: string;
  inputClass?: string;
  errorClass?: string;
}

const Input = ({
  label,
  icon: Icon,
  htmlName,
  parentClass,
  labelClass,
  inputClass,
  error,
  errorClass,
  ...rest
}: InputProps) => {
  return (
    <div
      className={cn("flex flex-col items-start w-[18rem] my-4", parentClass)}
    >
      {label && (
        <label
          htmlFor={htmlName}
          className={cn("font-semibold text-md text-text", labelClass)}
        >
          {label}
        </label>
      )}
      {Icon ? (
        <div className="w-full flex items-center gap-4">
          <Icon size={24} />
          <input
            name={htmlName}
            type="text"
            className={cn(
              "w-full py-1.5 px-2 text-text border-b border-b-text/20 outline-none focus:border-primary transition duration-300 placeholder:text-primary/50",
              inputClass,
              error && "border-red-501",
            )}
            {...rest}
          />
        </div>
      ) : (
        <input
          name={htmlName}
          type="text"
          className={cn(
            "w-full py-2 px-2 text-text border-b border-b-text/20 outline-none focus:border-primary transition duration-300 placeholder:text-primary/50",
            inputClass,
            error && "border-red-501",
          )}
          {...rest}
        />
      )}
      {error && (
        <span className={cn("text-red-500", errorClass)}>{error.message}</span>
      )}
    </div>
  );
};

export default Input;
