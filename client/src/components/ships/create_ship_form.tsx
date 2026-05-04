import { zodResolver } from "@hookform/resolvers/zod";
import axios from "axios";
import { useState } from "react";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";
import * as z from "zod";
import { Button } from "../ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "../ui/dialog";
import type { FieldConfig } from "@/types";
import RenderField from "../inputs/render_field";

const ShipSchema = z.object({
  name: z.string().min(1),
  imo: z
    .string()
    .min(7, { error: "IMO cannot be less than 7 digits" })
    .max(7, { error: "IMO cannot be more than 7 digits" })
    .optional(),
});
type ShipFormData = z.infer<typeof ShipSchema>;

const fieldConfig: Record<keyof ShipFormData, FieldConfig> = {
  name: {
    label: "Ship name",
    type: "input",
    placeholder: "e.g. Al Rekayyat",
  },
  imo: {
    label: "Ship IMO",
    type: "input",
    inputType: "number",
    placeholder: "e.g. 487829895",
  },
};

interface CreateShipForm {
  onCreated: (shipId: string) => void;
}

const CreateShipForm = ({ onCreated }: CreateShipForm) => {
  const [loading, setLoading] = useState(false);
  const { control, handleSubmit } = useForm({
    resolver: zodResolver(ShipSchema),
    mode: "all",
    defaultValues: {
      name: "",
      imo: "",
    },
  });

  const onSubmit = async (data: ShipFormData) => {
    setLoading(true);
    try {
      const res = await axios.post("/ships", data);
      console.log(res.data);
      onCreated(res.data.id);
    } catch (err) {
      console.log(err);
      toast.error("Failed to create ship");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant={"outline"} className="col-span-full">
          Create ship
        </Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle className="text-primary text-xl font-semibold">
            Create ship
          </DialogTitle>
          <DialogDescription>
            Ship not found - fill in the details to create it
          </DialogDescription>
        </DialogHeader>
        <form
          id="ship-form"
          onSubmit={handleSubmit(onSubmit)}
          className="grid grid-cols-2 gap-4"
        >
          {(Object.keys(ShipSchema.shape) as (keyof ShipFormData)[])
            .filter((field) => fieldConfig[field] !== null)
            .map((field) => (
              <RenderField
                key={field}
                fieldKey={field}
                control={control}
                config={fieldConfig[field]}
              />
            ))}
        </form>
        <DialogFooter>
          <Button
            disabled={loading}
            form="ship-form"
            className="w-full"
            type="submit"
          >
            Create ship
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export default CreateShipForm;
