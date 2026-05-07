import { Controller, useWatch, type Control } from "react-hook-form";
import { Field, FieldDescription, FieldError, FieldLabel } from "../ui/field";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../ui/select";
import { Input } from "../ui/input";
import { cn } from "@/lib/utils";
import type { FieldConfig, SelectOption } from "@/types";
import { Popover, PopoverContent, PopoverTrigger } from "../ui/popover";
import { Button } from "../ui/button";
import {
  CalendarIcon,
  Check,
  ChevronsUpDown,
  CircleQuestionMark,
  Plus,
  X,
} from "lucide-react";
import { format } from "date-fns";
import { Calendar } from "../ui/calendar";
import {
  HybridTooltip,
  HybridTooltipContent,
  HybridTooltipProvider,
  HybridTooltipTrigger,
} from "../ui/hyprid-tooltip";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "../ui/accordion";
import { useRef, useState } from "react";
import { ScrollArea } from "../ui/scroll-area";
import {
  Combobox,
  ComboboxChip,
  ComboboxChips,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxGroup,
  ComboboxInput,
  ComboboxItem,
  ComboboxLabel,
  ComboboxList,
  ComboboxValue,
  useComboboxAnchor,
} from "../ui/combobox";
import { Portal } from "radix-ui";
import React from "react";
import GroupedMultiSelect from "./grouped_multiselect";
import MultiSelect from "./multiselect";

interface RenderFieldProps {
  fieldKey: string;
  config: FieldConfig;
  control: Control<any>;
  parentClass?: string;
  textareaClass?: string;
  inputClass?: string;
  comboboxContainer?: HTMLElement | null;
}

const RenderField = ({
  fieldKey,
  config,
  control,
  parentClass,
  textareaClass,
  inputClass,
  comboboxContainer,
}: RenderFieldProps) => {
  return (
    <Controller
      name={fieldKey}
      control={control}
      render={({ field, fieldState }) => (
        <Field
          aria-invalid={fieldState.invalid}
          className={cn("", parentClass)}
        >
          <div className="flex items-center gap-2">
            <FieldLabel htmlFor={fieldKey}>{config.label}</FieldLabel>
            {config.hint && (
              <HybridTooltipProvider>
                <HybridTooltip>
                  <HybridTooltipTrigger>
                    <CircleQuestionMark
                      size={14}
                      className="text-muted-foreground"
                    />
                  </HybridTooltipTrigger>
                  <HybridTooltipContent className="bg-background">
                    <p>{config.hint}</p>
                  </HybridTooltipContent>
                </HybridTooltip>
              </HybridTooltipProvider>
            )}
          </div>
          {config.type === "textarea" ? (
            <Textarea
              {...field}
              placeholder={config.placeholder}
              className={cn(textareaClass)}
            />
          ) : config.type === "select" ? (
            <Combobox
              items={config.options}
              itemToStringValue={(items) => items.label}
              value={
                config.options?.find((opt) => opt.value === field.value) || null
              }
              onValueChange={(item) => field.onChange(item?.value)}
            >
              <ComboboxInput placeholder={config.placeholder} showClear />
              <ComboboxContent container={comboboxContainer}>
                <ComboboxEmpty>No items found.</ComboboxEmpty>
                <ComboboxList
                  className={
                    "z-99999999 pointer-events-auto touch-action-pan-y overflow-y-auto"
                  }
                >
                  {(item) => (
                    <ComboboxItem key={item.value} value={item}>
                      {item.label}
                    </ComboboxItem>
                  )}
                </ComboboxList>
              </ComboboxContent>
            </Combobox>
          ) : // <Select
          //   name={field.name}
          //   value={field.value}
          //   onValueChange={field.onChange}
          // >
          //   <SelectTrigger aria-invalid={fieldState.invalid}>
          //     <SelectValue placeholder={config.placeholder} />
          //   </SelectTrigger>
          //   <SelectContent>
          //     {config.options?.map((opt) => (
          //       <SelectItem key={opt.value} value={opt.value}>
          //         {opt.label}
          //       </SelectItem>
          //     ))}
          //   </SelectContent>
          // </Select>
          config.type === "create-select" ? (
            (() => {
              const triggerRef = useRef<HTMLButtonElement>(null);
              const [search, setSearch] = useState("");
              const [open, setOpen] = useState(false);
              const [customOptions, setCustomOptions] = useState<
                SelectOption[]
              >([]);

              const allOptions = [...(config.options ?? []), ...customOptions];
              const filteredOptions = allOptions.filter((opt) =>
                opt.label.toLowerCase().includes(search.toLowerCase()),
              );
              const canCreate =
                search.trim() !== "" &&
                !allOptions.some(
                  (o) => o.label.toLowerCase() === search.trim().toLowerCase(),
                );

              return (
                <Popover open={open} onOpenChange={setOpen}>
                  <PopoverTrigger asChild>
                    <Button
                      ref={triggerRef}
                      variant="outline"
                      role="combobox"
                      className={cn(
                        "w-full justify-between font-normal",
                        !field.value && "text-muted-foreground",
                      )}
                    >
                      {field.value
                        ? (allOptions.find((o) => o.value === field.value)
                            ?.label ?? field.value)
                        : config.placeholder}
                      <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent
                    className="p-0"
                    align="start"
                    style={{ width: triggerRef.current?.offsetWidth }}
                  >
                    <div className="p-2 border-b border-border">
                      <Input
                        placeholder="Search or create..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        className="h-8 text-sm"
                        autoFocus
                      />
                    </div>
                    <ScrollArea className="max-h-56">
                      <div className="p-1 flex flex-col">
                        {canCreate && (
                          <button
                            type="button"
                            onClick={() => {
                              const newOption = {
                                value: search
                                  .trim()
                                  .toUpperCase()
                                  .replace(/\s+/g, "_"),
                                label: search.trim(),
                              };
                              setCustomOptions((prev) => [...prev, newOption]);
                              field.onChange(newOption.value);
                              setSearch("");
                              setOpen(false);
                            }}
                            className="flex items-center gap-2 px-3 py-2 text-sm text-left rounded-md hover:bg-muted/50 transition-colors text-primary"
                          >
                            <Plus className="w-3.5 h-3.5 shrink-0" />
                            Create "{search.trim()}"
                          </button>
                        )}
                        {filteredOptions.length === 0 && !canCreate && (
                          <p className="text-xs text-muted-foreground text-center py-4">
                            No options found
                          </p>
                        )}
                        {filteredOptions.map((opt) => {
                          const isSelected = field.value === opt.value;
                          return (
                            <button
                              key={opt.value}
                              type="button"
                              onClick={() => {
                                field.onChange(opt.value);
                                setSearch("");
                                setOpen(false);
                              }}
                              className={cn(
                                "flex items-center justify-between px-3 py-2 text-sm text-left rounded-md hover:bg-muted/50 transition-colors first-letter:uppercase",
                                isSelected && "bg-muted font-medium",
                              )}
                            >
                              {opt.label.charAt(0).toUpperCase() +
                                opt.label.slice(1).toLowerCase()}
                              {isSelected && (
                                <Check className="h-3.5 w-3.5 shrink-0" />
                              )}
                            </button>
                          );
                        })}
                      </div>
                    </ScrollArea>
                  </PopoverContent>
                </Popover>
              );
            })()
          ) : config.type === "multiselect" ? (
            <MultiSelect
              config={config}
              field={field}
              comboboxContainer={comboboxContainer!}
            />
          ) : config.type === "grouped-select" ? (
            // (() => {
            //   const triggerRef = useRef<HTMLButtonElement>(null);
            //   return (
            //     <Popover>
            //       <PopoverTrigger asChild>
            //         <Button
            //           ref={triggerRef}
            //           variant="outline"
            //           role="combobox"
            //           className={cn(
            //             "w-full justify-between font-normal",
            //             !field.value && "text-muted-foreground",
            //           )}
            //         >
            //           {field.value
            //             ? config.groupedOptions
            //                 ?.flatMap((g) => g.options)
            //                 .find((o) => o.value === field.value)?.label
            //             : config.placeholder}
            //           <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
            //         </Button>
            //       </PopoverTrigger>
            //       <PopoverContent
            //         className="p-0 overflow-hidden flex flex-col max-h-100"
            //         style={{
            //           width: triggerRef.current?.offsetWidth,
            //         }}
            //         align="start"
            //       >
            //         <ScrollArea className="h-full w-full overflow-y-auto">
            //           <div className="p-2">
            //             <Accordion type="multiple" className="w-full">
            //               {config.groupedOptions?.map((group) => (
            //                 <AccordionItem
            //                   key={group.label}
            //                   value={group.label}
            //                   className="border-b last:border-0"
            //                 >
            //                   <AccordionTrigger className="px-3 py-2 text-sm hover:no-underline hover:bg-muted/50">
            //                     {group.label}
            //                   </AccordionTrigger>
            //                   <AccordionContent className="pb-0">
            //                     <div className="flex flex-col">
            //                       {group.options.map((opt) => (
            //                         <button
            //                           key={opt.value}
            //                           type="button"
            //                           onClick={() => {
            //                             field.onChange(opt.value);
            //                           }}
            //                           className={cn(
            //                             "flex items-center justify-between px-6 py-2 text-sm text-left hover:bg-muted/50 transition-colors",
            //                             field.value === opt.value &&
            //                               "bg-muted font-medium",
            //                           )}
            //                         >
            //                           {opt.label}
            //                           {field.value === opt.value && (
            //                             <Check className="h-3.5 w-3.5 shrink-0" />
            //                           )}
            //                         </button>
            //                       ))}
            //                     </div>
            //                   </AccordionContent>
            //                 </AccordionItem>
            //               ))}
            //             </Accordion>
            //           </div>
            //         </ScrollArea>
            //       </PopoverContent>
            //     </Popover>
            //   );
            // })()
            <Combobox
              items={config.groupedOptions?.flatMap((g) => g.options) || []}
              itemToStringValue={(item) => item.label}
              value={
                config.groupedOptions
                  ?.flatMap((g) => g.options)
                  .find((opt) => opt.value === field.value) || null
              }
              onValueChange={(item) => field.onChange(item?.value)}
            >
              <ComboboxInput placeholder={config.placeholder} showClear />
              <ComboboxContent container={comboboxContainer}>
                <ComboboxEmpty>No results found.</ComboboxEmpty>
                <ComboboxList
                  className={
                    "z-9999999 pointer-events-auto touch-action-pan-y overflow-y-auto"
                  }
                >
                  {config.groupedOptions?.map((group) => (
                    <ComboboxGroup key={group.label}>
                      <ComboboxLabel>{group.label}</ComboboxLabel>
                      {group.options.map((opt) => (
                        <ComboboxItem key={opt.value} value={opt}>
                          <div className="flex items-center justify-between w-full">
                            {opt.label}
                            {/* {field.value === opt.value && (
                              <Check className="h-4 w-4 opacity-100" />
                            )} */}
                          </div>
                        </ComboboxItem>
                      ))}
                    </ComboboxGroup>
                  ))}
                </ComboboxList>
              </ComboboxContent>
            </Combobox>
          ) : config.type === "grouped-multiselect" ? (
            <GroupedMultiSelect
              config={config}
              field={field}
              comboboxContainer={comboboxContainer!}
            />
          ) : // (() => {
          //   const allOptions =
          //     config.groupedOptions?.flatMap((g) => g.options) || [];
          //   const selectedValues: string[] = field.value ?? [];
          //   const selectedItems = allOptions.filter((opt) =>
          //     selectedValues.includes(opt.value),
          //   );
          //   const anchor = useComboboxAnchor();

          //   return (
          //     <Combobox
          //       multiple
          //       items={allOptions}
          //       itemToStringValue={(item) => item.label}
          //       value={selectedItems}
          //       onValueChange={(items) =>
          //         field.onChange(items.map((i) => i.value))
          //       }
          //     >
          //       <ComboboxChips ref={anchor} className={"w-full max-w-xs"}>
          //         <ComboboxValue>
          //           {(values: SelectOption[]) => (
          //             <React.Fragment>
          //               {values.map((value) => (
          //                 <ComboboxChip key={value.value}>
          //                   {value.label}
          //                 </ComboboxChip>
          //               ))}
          //             </React.Fragment>
          //           )}
          //         </ComboboxValue>
          //         <ComboboxInput placeholder={config.placeholder} />
          //       </ComboboxChips>
          //       <ComboboxContent
          //         container={comboboxContainer}
          //         anchor={anchor}
          //       >
          //         <ComboboxEmpty>No results found.</ComboboxEmpty>
          //         <ComboboxList className="overflow-y-auto">
          //           {config.groupedOptions?.map((group) => (
          //             <ComboboxGroup key={group.label}>
          //               <ComboboxLabel>{group.label}</ComboboxLabel>
          //               {group.options.map((opt) => (
          //                 <ComboboxItem key={opt.value} value={opt}>
          //                   {opt.label}
          //                 </ComboboxItem>
          //               ))}
          //             </ComboboxGroup>
          //           ))}
          //         </ComboboxList>
          //       </ComboboxContent>
          //     </Combobox>
          //   );
          // const triggerRef = useRef<HTMLButtonElement>(null);
          // const selected: string[] = field.value ?? [];
          // return (
          //   <Popover>
          //     <PopoverTrigger asChild>
          //       <Button
          //         ref={triggerRef}
          //         variant="outline"
          //         role="combobox"
          //         className={cn(
          //           "w-full justify-between font-normal min-h-9 h-auto",
          //           selected.length === 0 && "text-muted-foreground",
          //         )}
          //       >
          //         <div className="flex flex-wrap gap-1 py-1">
          //           {selected.length === 0
          //             ? config.placeholder
          //             : selected.map((val) => {
          //                 const label = config.groupedOptions
          //                   ?.flatMap((g) => g.options)
          //                   .find((o) => o.value === val)?.label;
          //                 return (
          //                   <span
          //                     key={val}
          //                     className="inline-flex items-center gap-1 bg-muted text-xs px-2 py-0.5 rounded-md"
          //                   >
          //                     {label}
          //                     <X
          //                       className="h-3 w-3 cursor-pointer hover:text-destructive"
          //                       onClick={(e) => {
          //                         e.stopPropagation();
          //                         field.onChange(
          //                           selected.filter((v) => v !== val),
          //                         );
          //                       }}
          //                     />
          //                   </span>
          //                 );
          //               })}
          //         </div>
          //         <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
          //       </Button>
          //     </PopoverTrigger>
          //     <PopoverContent
          //       className="p-0 overflow-hidden flex flex-col max-h-100"
          //       style={{ width: triggerRef.current?.offsetWidth }}
          //       align="start"
          //     >
          //       <ScrollArea className="h-full w-full overflow-y-auto">
          //         <div className="p-2">
          //           <Accordion type="multiple" className="w-full">
          //             {config.groupedOptions?.map((group) => (
          //               <AccordionItem
          //                 key={group.label}
          //                 value={group.label}
          //                 className="border-b last:border-0"
          //               >
          //                 <AccordionTrigger className="px-3 py-2 text-sm hover:no-underline hover:bg-muted/50">
          //                   <div className="flex items-center gap-2">
          //                     {group.label}
          //                     {group.options.some((o) =>
          //                       selected.includes(o.value),
          //                     ) && (
          //                       <span className="text-xs bg-primary text-primary-foreground rounded-full px-1.5 py-0.5 leading-none">
          //                         {
          //                           group.options.filter((o) =>
          //                             selected.includes(o.value),
          //                           ).length
          //                         }
          //                       </span>
          //                     )}
          //                   </div>
          //                 </AccordionTrigger>
          //                 <AccordionContent className="pb-0">
          //                   <div className="flex flex-col">
          //                     {group.options.map((opt) => {
          //                       const isSelected = selected.includes(
          //                         opt.value,
          //                       );
          //                       return (
          //                         <button
          //                           key={opt.value}
          //                           type="button"
          //                           onClick={() => {
          //                             field.onChange(
          //                               isSelected
          //                                 ? selected.filter(
          //                                     (v) => v !== opt.value,
          //                                   )
          //                                 : [...selected, opt.value],
          //                             );
          //                           }}
          //                           className={cn(
          //                             "flex items-center gap-2 px-6 py-2 text-sm text-left hover:bg-muted/50 transition-colors",
          //                             isSelected && "bg-muted font-medium",
          //                           )}
          //                         >
          //                           <div
          //                             className={cn(
          //                               "h-4 w-4 shrink-0 rounded-sm border flex items-center justify-center",
          //                               isSelected
          //                                 ? "bg-primary border-primary"
          //                                 : "border-muted-foreground/50",
          //                             )}
          //                           >
          //                             {isSelected && (
          //                               <Check className="h-3 w-3 text-primary-foreground" />
          //                             )}
          //                           </div>
          //                           {opt.label}
          //                         </button>
          //                       );
          //                     })}
          //                   </div>
          //                 </AccordionContent>
          //               </AccordionItem>
          //             ))}
          //           </Accordion>
          //         </div>
          //       </ScrollArea>
          //     </PopoverContent>
          //   </Popover>
          // );
          // })()
          config.type === "combo" ? (
            <div className="flex gap-2">
              <Controller
                name={config.selectKey!}
                control={control}
                render={({ field: selectField }) => (
                  <Select
                    value={selectField.value}
                    onValueChange={selectField.onChange}
                  >
                    <SelectTrigger className="min-w-fit max-w-35 shrink-0">
                      <SelectValue placeholder={config.selectPlaceholder} />
                    </SelectTrigger>
                    <SelectContent>
                      {config.selectOptions?.map((opt) => (
                        <SelectItem key={opt.value} value={opt.value}>
                          {opt.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                )}
              />
              <Input
                {...field}
                type={config.inputType ?? "text"}
                placeholder={config.placeholder}
                className={cn("flex-1", inputClass)}
              />
            </div>
          ) : config.type === "date" ? (
            (() => {
              const watchedValue =
                config.dateLimit && "fieldKey" in config.dateLimit
                  ? useWatch({ control, name: config.dateLimit.fieldKey })
                  : null;

              const getDisabled = (date: Date): boolean => {
                if (!config.dateLimit || config.dateLimit.type === "none")
                  return false;
                const today = new Date();
                today.setHours(0, 0, 0, 0);

                switch (config.dateLimit.type) {
                  case "past":
                    return date > today;
                  case "future":
                    return date < today;
                  case "after": {
                    if (!watchedValue) return false;
                    const ref = new Date(watchedValue);
                    ref.setHours(0, 0, 0, 0);
                    return date <= ref;
                  }
                  case "before": {
                    if (!watchedValue) return false;
                    const ref = new Date(watchedValue);
                    ref.setHours(0, 0, 0, 0);
                    return date >= ref;
                  }
                  case "range":
                    if (config.dateLimit.min && date < config.dateLimit.min)
                      return true;
                    if (config.dateLimit.max && date > config.dateLimit.max)
                      return true;
                    return false;
                  default:
                    return false;
                }
              };

              return (
                <Popover>
                  <PopoverTrigger asChild>
                    <Button
                      variant="outline"
                      className={cn(
                        "w-full justify-start text-left font-normal",
                        !field.value && "text-muted-foreground",
                      )}
                    >
                      <CalendarIcon className="mr-2 h-4 w-4" />
                      {field.value
                        ? format(new Date(field.value), "PPP")
                        : (config.placeholder ?? "Pick a date")}
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-auto p-0">
                    <Calendar
                      mode="single"
                      selected={field.value ? new Date(field.value) : undefined}
                      onSelect={(date) => field.onChange(date?.toISOString())}
                      disabled={getDisabled}
                      captionLayout="dropdown"
                      autoFocus
                    />
                  </PopoverContent>
                </Popover>
              );
            })()
          ) : (
            <Input
              {...field}
              type={config.inputType ?? "text"}
              placeholder={config.placeholder}
              className={cn(inputClass)}
            />
          )}

          {config.description && (
            <FieldDescription>{config.description}</FieldDescription>
          )}
          {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
        </Field>
      )}
    />
  );
};

export default RenderField;
