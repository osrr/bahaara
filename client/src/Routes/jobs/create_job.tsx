import type { FieldConfig, Job, SelectOption } from "@/types";
import { useNavigate, useParams } from "react-router";
import * as z from "zod";
import RenderField from "../../components/inputs/render_field";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "../../components/ui/button";
import { cn, groupBy, positionGroups } from "@/lib/utils";
import { useState } from "react";
import toast from "react-hot-toast";
import axios from "axios";
import ShipLookup from "../../components/ships/ship_lookup";
import { useCreateJob } from "@/hooks/use_jobs";
import { useCompanyByUserId, useCompanyContext } from "@/hooks/use_companies";
import ProtectedRoute from "../protected_route";
import { TRADING_AREAS } from "@/data/trading_areas";

const JobSchema = z.object({
  position: z.string().min(1, "Must provide a position"),
  doj: z.coerce.date().optional(),
  contract_duration: z.coerce.number().int().optional(),
  trad_area: z.string().optional(),
  salary: z.coerce.number().int().optional(),
  salaryCurrency: z.string().min(1).optional(),
  description: z.string().optional(),
});
type JobFormData = z.infer<typeof JobSchema>;

const fieldConfig: Record<keyof JobFormData, FieldConfig | null> = {
  position: {
    label: "Position",
    type: "grouped-select",
    placeholder: "e.g. Captain",
    groupedOptions: positionGroups,
  },
  doj: {
    label: "Date of Joining",
    type: "date",
    placeholder: "...Select date",
    dateLimit: { type: "future" },
  },
  contract_duration: {
    label: "Contract Duration",
    type: "input",
    hint: "Contract duration is specified by month",
    placeholder: "e.g. 3",
  },
  trad_area: {
    label: "Trading Area",
    type: "select",
    placeholder: "e.g. Worldwide",
    options: TRADING_AREAS,
  },
  salary: {
    label: "Salary",
    hint: "Salary is specified per month",
    type: "combo",
    placeholder: "e.g. 300EUR/day",
    inputType: "number",
    selectKey: "salaryCurrency",
    selectPlaceholder: "USD",
    selectOptions: [
      { value: "USD", label: "USD" },
      { value: "EUR", label: "EUR" },
      { value: "SAR", label: "SAR" },
      { value: "AED", label: "AED" },
    ],
  },
  salaryCurrency: null,
  description: {
    label: "Description",
    type: "textarea",
  },
};

const CreateJob = () => {
  const params = useParams();
  const navigate = useNavigate();
  const { data: context, isLoading } = useCompanyContext(params.companyId!);
  const { mutate: createJob, isPending } = useCreateJob();
  const [shipId, setShipId] = useState<string | null>(null);
  const { control, handleSubmit } = useForm({
    resolver: zodResolver(JobSchema),
    defaultValues: {
      position: "",
      doj: "",
      contract_duration: 0,
      salary: 0,
      salaryCurrency: "",
      description: "",
    },
  });

  const onSubmit = async (data: JobFormData) => {
    if (!shipId) {
      toast.error("Please select or create a ship first");
      return;
    }
    createJob(
      { ...data, shipId, companyId: context?.company.id },
      {
        onSuccess: (data) => {
          toast.success("Job posted!");
          navigate(`/jobs/${data.id}`);
        },
        onError: (err) => {
          console.log(err);
          toast.error("Something went wrong");
        },
      },
    );
    // setLoading(true);
    // console.log("Job data:", data);
    // try {
    //   await axios.post("/jobs", {
    //     ...data,
    //     shipId: shipId,
    //     companyId: params.companyId,
    //   });
    // } catch (err) {
    //   if (axios.isAxiosError(err)) {
    //     toast.error(err.response?.data);
    //   } else {
    //     toast.error("Something went wrong");
    //   }
    // } finally {
    //   setLoading(false);
    // }
  };
  return (
    <ProtectedRoute
      isOwner={context?.isOwner}
      isLoading={isLoading}
      fallbackPath={`/companies/${params.companyId}`}
    >
      <div className="container mx-auto max-w-3xl px-4 my-5 min-h-fit h-screen">
        <h1 className="text-primary text-xl my-5 font-semibold">Post job</h1>
        <form
          onSubmit={handleSubmit(onSubmit)}
          className="grid grid-cols-1 md:grid-cols-2 my-5 gap-4 h-fit"
        >
          {(Object.keys(JobSchema.shape) as (keyof JobFormData)[])
            .filter((field) => fieldConfig[field] !== null)
            .map((field) => (
              <RenderField
                key={field}
                fieldKey={field}
                control={control}
                config={fieldConfig[field]!}
                parentClass={cn(
                  field === "description"
                    ? "col-span-full"
                    : "col-span-full md:col-span-1",
                )}
                textareaClass="h-[215px]"
              />
            ))}
          {/* Ship lookup */}
          <ShipLookup
            ownerId={params.companyId!}
            onShipSelected={(id) => setShipId(id)}
          />
          <Button
            disabled={isPending || !shipId}
            className="col-start-1 w-full md:col-start-2 md:w-[80%] ml-auto"
          >
            Post job
          </Button>
        </form>
      </div>
    </ProtectedRoute>
  );
};

export default CreateJob;
