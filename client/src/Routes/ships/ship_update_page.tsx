import RenderField from "@/components/inputs/render_field";
import { Button } from "@/components/ui/button";
import { COUNTRY_OPTIONS } from "@/constants";
import { ENGINE_TYPES } from "@/data/engine_types";
import { useMe } from "@/hooks/use_auth";
import { useCreateShip, useShip, useUpdateShip } from "@/hooks/use_ships";
import { vesselsGroups } from "@/lib/utils";
import type { FieldConfig } from "@/types";
import { zodResolver } from "@hookform/resolvers/zod";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";
import { useNavigate, useParams } from "react-router";
import * as z from "zod";

const ShipSchema = z.object({
  name: z.string().min(1, "Vessel name is required"),
  imo: z
    .string()
    .length(7, "IMO number must be exactly 7 digits")
    .regex(/^\d+$/, "IMO must contain only numeric digits"),

  type: z.string().optional(),
  flag: z.string().optional(),
  year: z.coerce
    .number()
    .min(1800, "Please enter a valid year of build")
    .max(new Date().getFullYear() + 5, "Year cannot be too far in the future")
    .optional(),
  tonnage: z.string().optional(),

  e_type: z.string().optional(),
  e_model: z.string().optional(),
  e_count: z.coerce
    .number()
    .min(1, "Engine count must be at least 1")
    .optional(),
  e_pow: z.coerce
    .number()
    .min(1, "Engine power must be a positive value")
    .optional(),
});
type ShipFormData = z.infer<typeof ShipSchema>;

const fieldConfig: Record<keyof ShipFormData, FieldConfig | null> = {
  name: {
    label: "Vessel Name",
    type: "input",
    placeholder: "e.g. Al Rekayyat",
  },
  imo: {
    label: "Vessel's IMO",
    type: "input",
    inputType: "number",
  },
  type: {
    label: "Vessel's Type",
    type: "grouped-select",
    groupedOptions: vesselsGroups,
  },
  flag: {
    label: "Vessel's Flag",
    type: "select",
    options: COUNTRY_OPTIONS,
  },
  year: {
    label: "Year",
    type: "input",
    inputType: "number",
  },
  tonnage: {
    label: "Tonnage",
    type: "input",
    inputType: "number",
  },
  e_type: {
    label: "Engine",
    type: "select",
    options: ENGINE_TYPES,
  },
  e_model: {
    label: "Engine Model",
    type: "input",
    placeholder: "e.g. 6S80ME-C",
  },
  e_pow: {
    label: "Engine Power",
    type: "combo",
    inputType: "number",
    selectKey: "e_count",
    selectPlaceholder: "e.g. 1x",
    selectOptions: [
      { value: "1", label: "1x" },
      { value: "2", label: "2x" },
      { value: "4", label: "4x" },
    ],
  },
  e_count: null,
};

const ShipUpdatePage = () => {
  const params = useParams();
  const navigate = useNavigate();
  const [enginePower, setEnginePower] = useState(0);
  const { data: ship } = useShip(params.id!);
  const { mutate: updateShip, isPending } = useUpdateShip(params.id!);
  const { handleSubmit, control, watch, reset } = useForm({
    resolver: zodResolver(ShipSchema),
    defaultValues: {
      name: "",
      imo: "",
      type: "",
      flag: "",
      year: "",
      tonnage: "",
      e_type: "",
      e_model: "",
      e_pow: "",
      e_count: "1",
    },
  });

  useEffect(() => {
    if (ship) {
      reset({
        name: ship.name,
        imo: ship.imo ?? "",
        type: ship.type ?? "",
        flag: ship.flag ?? "",
        year: ship.year ?? "",
        tonnage: String(ship.tonnage) ?? "",
        e_type: ship.e_type ?? "",
        e_model: ship.e_model ?? "",
        e_pow: ship.e_pow ?? "",
        e_count: String(ship.e_count) ?? "",
      });
    }
  }, []);

  const submit = async (data: ShipFormData) => {
    console.log(data);
    updateShip(
      {
        ...data,
        tonnage: Number(data.tonnage),
      },
      {
        onSuccess: (ship) => {
          toast.success("Created a new ship");
          navigate(`/vessels/${ship.id}`);
        },
        onError: () => {
          toast.error("Failed to create ship. Try again later");
        },
      },
    );
  };

  const e_pow = watch("e_pow");
  const e_count = watch("e_count");

  useEffect(() => {
    const calculated = Number(e_pow) * Number(e_count);
    setEnginePower(calculated);
  }, [e_pow, e_count]);

  return (
    <div className="container max-w-3xl mx-auto px-4 my-5 min-h-fit h-screen">
      <h1 className="text-lg text-primary font-semibold">Create new vessel</h1>
      <form
        onSubmit={handleSubmit(submit)}
        className="grid grid-cols-1 md:grid-cols-2 my-5 gap-4 h-fit"
      >
        {(Object.keys(ShipSchema.shape) as (keyof ShipFormData)[])
          .filter((field) => fieldConfig[field] !== null)
          .map((field) => {
            if (field === "e_pow") {
              fieldConfig[field]!.description = `Total Power: ${enginePower}KW`;
            }

            return (
              <RenderField
                key={field}
                fieldKey={field}
                control={control}
                config={fieldConfig[field]!}
              />
            );
          })}
        <div />
        <Button
          className="col-start-1 w-full md:col-start-2 ml-auto"
          disabled={isPending}
        >
          Save
        </Button>
      </form>
    </div>
  );
};

export default ShipUpdatePage;
