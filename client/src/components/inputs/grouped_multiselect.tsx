import { X } from "lucide-react";
import {
  Combobox,
  ComboboxChip,
  ComboboxChips,
  ComboboxChipsInput,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxGroup,
  ComboboxItem,
  ComboboxLabel,
  ComboboxList,
  ComboboxValue,
  useComboboxAnchor,
} from "../ui/combobox";
import React, { useState } from "react";
import type { FieldConfig, SelectOption } from "@/types";

interface GroupedMultiSelectProps {
  config: FieldConfig;
  field: any;
  comboboxContainer: HTMLElement | null;
}

const GroupedMultiSelect = ({
  config,
  field,
  comboboxContainer,
}: GroupedMultiSelectProps) => {
  const anchor = useComboboxAnchor();
  const [inputValue, setInputValue] = useState("");
  const allOptions = config.groupedOptions?.flatMap((g) => g.options) || [];
  const selectedValues: string[] = field.value ?? [];
  const selectedItems = allOptions.filter((opt) =>
    selectedValues.includes(opt.value),
  );

  const filteredGroups = config.groupedOptions
    ?.map((group) => ({
      ...group,
      options: group.options.filter((opt) =>
        opt.label.toLowerCase().includes(inputValue.toLowerCase()),
      ),
    }))
    .filter((group) => group.options.length > 0);

  const filteredOptions = filteredGroups?.flatMap((g) => g.options) || [];

  return (
    <Combobox
      multiple
      items={filteredOptions}
      itemToStringValue={(item) => item.label}
      value={selectedItems}
      onValueChange={(items) => field.onChange(items.map((i) => i.value))}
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
                    "max-w-full wrap-break-word whitespace-normal min-h-fit py-0.5"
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
          {filteredGroups?.map((group) => (
            <ComboboxGroup key={group.label}>
              <ComboboxLabel>{group.label}</ComboboxLabel>
              {group.options.map((opt) => (
                <ComboboxItem key={opt.value} value={opt}>
                  {opt.label}
                </ComboboxItem>
              ))}
            </ComboboxGroup>
          ))}
        </ComboboxList>
      </ComboboxContent>
    </Combobox>
  );
};

export default GroupedMultiSelect;
