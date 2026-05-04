import { X } from "lucide-react";
import {
  Combobox,
  ComboboxChip,
  ComboboxChips,
  ComboboxChipsInput,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxItem,
  ComboboxList,
  ComboboxValue,
  useComboboxAnchor,
} from "../ui/combobox";
import React, { useState } from "react";
import type { FieldConfig, SelectOption } from "@/types";

interface MultiSelectProps {
  config: FieldConfig;
  field: any;
  comboboxContainer: HTMLElement | null;
}

const MultiSelect = ({
  config,
  field,
  comboboxContainer,
}: MultiSelectProps) => {
  const anchor = useComboboxAnchor();
  const [inputValue, setInputValue] = useState("");
  const allOptions = config.options || [];
  const selectedValues: string[] = field.value ?? [];
  const selectedItems = allOptions.filter((opt) =>
    selectedValues.includes(opt.value),
  );

  const filteredOptions = allOptions.filter((opt) =>
    opt.label.toLowerCase().includes(inputValue.toLowerCase()),
  );

  return (
    <Combobox
      multiple
      items={filteredOptions} // 👈 filtered not all
      itemToStringValue={(item) => item.label}
      value={selectedItems}
      onValueChange={(items) => field.onChange(items.map((i) => i.value))}
      inputValue={inputValue} // 👈 controlled input
    >
      <ComboboxChips
        ref={anchor}
        className="w-full flex flex-wrap gap-1 min-h-9 h-auto px-3 py-1.5"
      >
        <ComboboxValue>
          {(values: SelectOption[]) => (
            <React.Fragment>
              {values.map((value) => (
                <ComboboxChip
                  key={value.value}
                  className={
                    "max-w-full wrap-break-word whitespace-normal py-0.5 min-h-fit"
                  }
                >
                  {value.label}
                </ComboboxChip>
              ))}
              <ComboboxChipsInput
                placeholder={
                  selectedItems.length === 0 ? config.placeholder : ""
                }
                onChange={(e) => setInputValue(e.target.value)}
              />
            </React.Fragment>
          )}
        </ComboboxValue>
        {selectedItems.length > 0 && (
          <button
            type="button"
            onClick={() => field.onChange([])}
            className="self-center ml-1 text-muted-foreground hover:text-foreground"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        )}
      </ComboboxChips>
      <ComboboxContent container={comboboxContainer} anchor={anchor}>
        <ComboboxEmpty>No results found.</ComboboxEmpty>
        <ComboboxList className="overflow-y-auto">
          {filteredOptions.map(
            (
              opt, // 👈 filteredOptions not allOptions
            ) => (
              <ComboboxItem key={opt.value} value={opt}>
                {opt.label}
              </ComboboxItem>
            ),
          )}
        </ComboboxList>
      </ComboboxContent>
    </Combobox>
  );
};

export default MultiSelect;
