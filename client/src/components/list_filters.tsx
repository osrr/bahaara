import { cn } from "@/lib/utils";
import type { FieldConfig } from "@/types";
import { ChevronDown, SlidersHorizontal, X } from "lucide-react";
import { useState } from "react";
import * as z from "zod";
import RenderField from "./inputs/render_field";
import {
  useForm,
  type Control,
  type DefaultValues,
  type FieldValues,
} from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "./ui/button";

interface ListFiltersProps<T extends FieldValues> {
  formSchema: z.ZodObject<any>;
  fieldConfig: Partial<Record<keyof T, FieldConfig>>;
  onSubmit: (data: T) => void;
  onReset: () => void;
}

const ListFilters = <T extends FieldValues>({
  formSchema,
  fieldConfig,
  onSubmit,
  onReset,
}: ListFiltersProps<T>) => {
  const [open, setOpen] = useState(true);
  const { control, handleSubmit, watch, reset } = useForm({
    resolver: zodResolver(formSchema),
    defaultValues: Object.keys(formSchema.shape).reduce((acc, key) => {
      const isArray =
        formSchema.shape[key] instanceof z.ZodArray ||
        formSchema.shape[key]._def.innerType instanceof z.ZodArray;

      return {
        ...acc,
        [key]: isArray ? [] : "",
      };
    }, {} as DefaultValues<T>),
  });

  const values = watch();

  const activeFilterCount = Object.values(values).filter((v) => {
    if (v === "" || v === undefined || v === null) return false;

    if (Array.isArray(v) && v.length === 0) return false;

    return true;
  }).length;
  const hasActiveFilters = activeFilterCount > 0;

  const handleLocalReset = () => {
    reset();
    onReset();
  };

  const schemaKeys = Object.keys(formSchema.shape) as Array<keyof T>;

  return (
    <div className="border border-border rounded-xl bg-background">
      {/* Filter header — always visible */}
      <div
        className="flex items-center justify-between px-4 py-3 cursor-pointer"
        onClick={() => setOpen((prev) => !prev)}
      >
        <div className="flex items-center gap-2">
          <SlidersHorizontal className="w-4 h-4 text-muted-foreground" />
          <span className="text-sm font-medium">Filters</span>
          {activeFilterCount > 0 && (
            <span className="text-xs bg-primary text-primary-foreground rounded-full px-1.5 py-0.5 leading-none">
              {activeFilterCount}
            </span>
          )}
        </div>
        <div className="flex items-center gap-3">
          {hasActiveFilters && (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                handleLocalReset();
              }}
              className="text-xs text-muted-foreground hover:text-foreground flex items-center gap-1 transition-colors"
            >
              <X className="w-3 h-3" />
              Reset
            </button>
          )}
          <ChevronDown
            className={cn(
              "w-4 h-4 text-muted-foreground transition-transform duration-200",
              open && "rotate-180",
            )}
          />
        </div>
      </div>

      {/* Filter fields — collapsible */}
      {open && (
        <form
          onSubmit={handleSubmit(onSubmit as any)}
          className="px-4 pb-4 border-t border-border pt-4 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3"
        >
          {schemaKeys
            .filter((field) => fieldConfig[field] !== null)
            .map((key) => (
              <RenderField
                key={String(key)}
                fieldKey={key as string}
                control={control as unknown as Control<any>}
                config={fieldConfig[key]!}
              />
            ))}
          <div className="col-span-full flex justify-end">
            <div className="flex items-center gap-2">
              <Button
                type="button"
                variant={"outline"}
                onClick={handleLocalReset}
              >
                Clear
              </Button>
              <Button type="submit">Search</Button>
            </div>
          </div>
        </form>
      )}
    </div>
  );
};

export default ListFilters;
