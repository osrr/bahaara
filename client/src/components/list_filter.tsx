import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { X } from "lucide-react";

export interface FilterField {
  key: string;
  label: string;
  type: "input" | "select";
  placeholder?: string;
  options?: { value: string; label: string }[];
}

interface ListFilterProps {
  fields: FilterField[];
  values: Record<string, string>;
  onChange: (key: string, value: string) => void;
  onReset: () => void;
}

const ListFilter = ({ fields, values, onChange, onReset }: ListFilterProps) => {
  const hasActiveFilters = Object.values(values).some((v) => v !== "");

  return (
    <div className="border border-border rounded-xl p-4 space-y-3 bg-background">
      <div className="flex items-center justify-between">
        <h2 className="text-sm font-medium">Filters</h2>
        {hasActiveFilters && (
          <Button
            variant="ghost"
            size="sm"
            onClick={onReset}
            className="h-7 text-xs text-muted-foreground hover:text-foreground gap-1"
          >
            <X className="w-3 h-3" />
            Reset
          </Button>
        )}
      </div>
      <div className="space-y-2">
        {fields.map((field) => (
          <div key={field.key}>
            <label className="text-xs text-muted-foreground mb-1 block">
              {field.label}
            </label>
            {field.type === "select" ? (
              <Select
                value={values[field.key] ?? ""}
                onValueChange={(val) => onChange(field.key, val)}
              >
                <SelectTrigger className="h-8 text-sm w-full">
                  <SelectValue placeholder={field.placeholder} />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="*">All</SelectItem>
                  {field.options?.map((opt) => (
                    <SelectItem key={opt.value} value={opt.value}>
                      {opt.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            ) : (
              <Input
                value={values[field.key] ?? ""}
                onChange={(e) => onChange(field.key, e.target.value)}
                placeholder={field.placeholder}
                className="h-8 text-sm"
              />
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default ListFilter;
