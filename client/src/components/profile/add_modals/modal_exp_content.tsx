import { Controller, useForm } from "react-hook-form";
import * as z from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useContext, useState } from "react";
import type { Experience, FieldConfig } from "../../../types";
import toast from "react-hot-toast";
import { Field, FieldError, FieldLabel } from "@/components/ui/field";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Button } from "@/components/ui/button";
import { formatDate } from "date-fns";
import { Calendar } from "@/components/ui/calendar";
import { ChevronDownIcon } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { useCreateExperience } from "@/hooks/profile/use_profile_experiences";
import { cn, dispatchEscapeKey, positionGroups } from "@/lib/utils";
import RenderField from "@/components/inputs/render_field";
import ShipLookup from "@/components/ships/ship_lookup";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { DialogContainerContext } from "../profile_section";

const WorkExpSchema = z.object({
  company: z.string(),
  jobRole: z.string(),
  startDate: z.coerce
    .date()
    .min(new Date("1900-01-01"), { error: "Invalid date" }),
  endDate: z.coerce.date().min(new Date("1900-01-01")).optional(),
  description: z.string().optional(),
});

type WorkExpFormData = z.infer<typeof WorkExpSchema>;

const fieldConfig: Record<keyof WorkExpFormData, FieldConfig> = {
  company: {
    label: "Company",
    type: "input",
  },
  jobRole: {
    label: "Position",
    type: "grouped-select",
    groupedOptions: positionGroups,
  },
  startDate: {
    label: "Start Date",
    type: "date",
    dateLimit: { type: "past" },
  },
  endDate: {
    label: "End Date",
    type: "date",
    dateLimit: { type: "after", fieldKey: "startDate" },
  },
  description: {
    label: "Description",
    type: "textarea",
  },
};

interface ModalExpContentProps {
  formId: string;
  profileId: string;
}

const ModalExpContent = ({ formId, profileId }: ModalExpContentProps) => {
  const comboboxContainerRef = useContext(DialogContainerContext);
  const [shipId, setShipId] = useState("");
  const { mutate: createExperience, isPending } =
    useCreateExperience(profileId);
  // const { close, toggleLoading } = useModal();
  const [descCount, setDescCount] = useState(0);

  const { handleSubmit, control } = useForm({
    resolver: zodResolver(WorkExpSchema),
    defaultValues: {
      company: "",
      jobRole: "",
      startDate: "",
      endDate: "",
      description: "",
    },
  });

  const onSubmit = async (data: WorkExpFormData) => {
    createExperience(
      { ...data, shipId },
      {
        onSuccess: () => {
          dispatchEscapeKey();
          toast.success("Added experience");
        },

        onError: () => {
          toast.error("Failed to add experience");
        },
      },
    );
  };

  return (
    <form id={formId} onSubmit={handleSubmit(onSubmit)}>
      <Tabs className="mb-5 min-h-fit">
        <TabsList variant={"line"} className="mb-4">
          <TabsTrigger
            value="details"
            className="data-active:text-primary after:bg-primary"
          >
            Experience Details
          </TabsTrigger>
          <TabsTrigger
            value="ship"
            className="data-active:text-primary after:bg-primary"
          >
            Select Ship
          </TabsTrigger>
        </TabsList>
        <TabsContent value="details" className="space-y-4">
          {(Object.keys(WorkExpSchema.shape) as (keyof WorkExpFormData)[]).map(
            (field) => (
              <RenderField
                key={field}
                fieldKey={field}
                control={control}
                config={fieldConfig[field]}
                parentClass={cn(
                  field === "description"
                    ? "col-span-full"
                    : "col-span-full md:col-span-1",
                )}
                textareaClass="h-[215px]"
                comboboxContainer={comboboxContainerRef}
              />
            ),
          )}
        </TabsContent>
        <TabsContent value="ship">
          <ShipLookup
            variant="compact"
            onShipSelected={(id) => setShipId(id)}
          />
        </TabsContent>
      </Tabs>
      {/* <Accordion type="single" collapsible>
        <AccordionItem value="details" defaultChecked={true}>
          <AccordionTrigger>Service Details</AccordionTrigger>
          <AccordionContent className="w-full space-y-4 min-h-fit"></AccordionContent>
        </AccordionItem>
        <AccordionItem value="ship">
          <AccordionTrigger>Ship</AccordionTrigger>
          <AccordionContent className=""></AccordionContent>
        </AccordionItem>
      </Accordion> */}
      <Button disabled={isPending} className="w-full">
        Add
      </Button>
    </form>
  );
};

export default ModalExpContent;
