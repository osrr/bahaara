import type { FieldConfig } from "@/types";
import * as z from "zod";
import { groupBy, vesselsGroups } from "@/lib/utils";
import { POSITIONS } from "@/data/department_positions";
import RenderField from "../inputs/render_field";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Separator } from "../ui/separator";
import { Button } from "../ui/button";
import { CERTIFICATES } from "@/data/certificates";

interface JobsFilterProps {
  children: React.ReactNode;
}

const FilterSchema = z.object({
  position: z
    .string()
    .min(1, { error: "You have to provide a valid position" })
    .optional(),
  vessel_type: z
    .string()
    .min(1, { error: "You have to provide a valid vessel type" })
    .optional(),
  certificates: z
    .string()
    .min(1, { error: "Must provide a valid certificate choice" })
    .optional(),
});
type FilterFormData = z.infer<typeof FilterSchema>;

const positionGroups = Object.entries(groupBy(POSITIONS, "category")).map(
  ([category, options]) => ({
    label: category.charAt(0).toUpperCase() + category.slice(1),
    options,
  }),
);

const certificateGroups = Object.entries(groupBy(CERTIFICATES, "category")).map(
  ([category, options]) => ({
    label: category.charAt(0).toUpperCase() + category.slice(1),
    options,
  }),
);

const fieldConfig: Record<keyof FilterFormData, FieldConfig | null> = {
  position: {
    label: "Position",
    type: "grouped-select",
    placeholder: "e.g. Second Officer",
    groupedOptions: positionGroups,
  },
  vessel_type: {
    label: "Vessel Type",
    type: "grouped-select",
    placeholder: "e.g. Bulk Carrier",
    groupedOptions: vesselsGroups,
  },
  certificates: {
    label: "Certificate",
    type: "multiselect",
    placeholder: "e.g. Basic Training",
    options: CERTIFICATES,
  },
};

const JobsFilter = ({ children }: JobsFilterProps) => {
  const { control, handleSubmit, reset } = useForm({
    resolver: zodResolver(FilterSchema),
    defaultValues: {
      position: "",
      vessel_type: "",
      certificates: "",
    },
  });
  return (
    <>
      <div className="border p-4 flex flex-col items-start rounded-lg">
        <h1 className="mb-5 text-xl font-semibold">Find Jobs</h1>
        <Separator className="mb-5" />
        <form id="filter-form" className="grid grid-cols-2 gap-4 w-full">
          {(Object.keys(FilterSchema.shape) as (keyof FilterFormData)[])
            .filter((field) => fieldConfig[field] !== null)
            .map((field) => (
              <RenderField
                key={field}
                fieldKey={field}
                control={control}
                config={fieldConfig[field]!}
              />
            ))}
        </form>
        <div className="flex items-center justify-end w-full gap-2 mt-5">
          <Button type="button" variant={"outline"} onClick={() => reset()}>
            Clear
          </Button>
          <Button type="submit" form="filter-form">
            Search
          </Button>
        </div>
      </div>
      {children}
    </>
  );
};

export default JobsFilter;
