import CreatableSelect from "react-select/creatable";
import { cn } from "../../lib/utils";

type CreatableSelectProps = React.ComponentProps<typeof CreatableSelect> & {
  label?: string;
  htmlName?: string;
  parentClass?: string;
  labelClass?: string;
  errorClass?: string;
  error?: { message?: string };
};

const CustomCreatableSelect = ({
  label,
  htmlName,
  parentClass,
  labelClass,
  errorClass,
  error,
  ...rest
}: CreatableSelectProps) => {
  return (
    <div
      className={cn("flex flex-col items-start w-[18rem] my-4", parentClass)}
    >
      {label && (
        <label
          htmlFor={htmlName}
          className={cn("font-semibold text-lg text-text", labelClass)}
        >
          {label}
        </label>
      )}
      <CreatableSelect
        inputId={htmlName}
        unstyled // removes all default styles so you start fresh
        classNames={{
          container: () => "w-full",
          control: ({ isFocused }) =>
            cn(
              "w-full py-1.5 px-2 text-text border-b border-b-text/20 transition duration-300",
              isFocused ? "border-primary" : "",
              error ? "border-red-500" : "",
            ),
          placeholder: () => "text-primary/50",
          input: () => "text-text",
          singleValue: () => "text-text",
          menu: () => "bg-background border border-text/20 rounded-md mt-1",
          option: ({ isFocused, isSelected }) =>
            cn(
              "px-3 py-2 cursor-pointer transition duration-200",
              isSelected ? "text-primary" : "text-text",
              isFocused ? "bg-white/10" : "",
            ),
          dropdownIndicator: () =>
            "text-text/50 hover:text-primary transition duration-200",
          indicatorSeparator: () => "hidden",
        }}
        {...rest}
      />
      {error && (
        <span className={cn("text-red-500", errorClass)}>{error.message}</span>
      )}
    </div>
  );
};

export default CustomCreatableSelect;
