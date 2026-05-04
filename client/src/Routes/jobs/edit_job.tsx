import { POSITIONS } from "@/data/department_positions";
import { cn, groupBy } from "@/lib/utils";
import type { FieldConfig } from "@/types";
import { zodResolver } from "@hookform/resolvers/zod";
import axios from "axios";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";
import { useNavigate, useParams } from "react-router";
import * as z from "zod";
import RenderField from "../../components/inputs/render_field";
import ShipLookup from "../../components/ships/ship_lookup";
import { Button } from "../../components/ui/button";
import { useAuth, useMe } from "@/hooks/use_auth";
import { useJob, useJobContext, useUpdateJob } from "@/hooks/use_jobs";
import ProtectedRoute from "../protected_route";

const JobSchema = z.object({
  position: z.string().min(1, "Must provide a position"),
  doj: z.coerce.date().optional(),
  contract_duration: z.coerce.number().int().optional(),
  salary: z.coerce.number().int().optional(),
  salaryCurrency: z.string().min(1).optional(),
  description: z.string().optional(),
});
type JobFormData = z.infer<typeof JobSchema>;

const positionGroups = Object.entries(groupBy(POSITIONS, "category")).map(
  ([category, options]) => ({
    label: category.charAt(0).toUpperCase() + category.slice(1),
    options,
  }),
);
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
  },
  contract_duration: {
    label: "Contract Duration",
    type: "input",
    description: "Contract duration is specified by month",
    placeholder: "e.g. 3",
  },
  salary: {
    label: "Salary",
    description: "Salary is specified per month",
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

const EditJob = () => {
  const params = useParams();
  const navigate = useNavigate();
  // const { user } = useAuth();
  // const { data: me } = useMe();
  const { data: context, isLoading } = useJobContext(params.jobId!);
  const { mutate: updateJob, isPending } = useUpdateJob(
    params.jobId!,
    context?.job.companyId!,
  );
  const job = context?.job;

  const [loading, setLoading] = useState(false);
  const [shipId, setShipId] = useState<string | null>(null);
  const { control, handleSubmit, reset } = useForm({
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

  // const isAuth = job?.company.userId === me?.user.id;

  useEffect(() => {
    if (job) {
      reset({
        position: job.position,
        doj: job.doj ?? "",
        contract_duration: job.contract_duration ?? "",
        salary: job.salary ?? "",
        salaryCurrency: job.salaryCurrency ?? "",
        description: job.description ?? "",
      });
    }
  }, [job]);

  const onSubmit = async (data: JobFormData) => {
    if (!shipId) {
      toast.error("Please select or create a ship first");
      return;
    }
    // setLoading(true);
    console.log("Job data:", data);
    updateJob(
      { ...data },
      {
        onSuccess: (data) => {
          toast.success("Job saved!");
          navigate(`/jobs/${data.id}`);
        },

        onError: (err) => {
          console.log(err);
          toast.error("Something went wrong");
        },
      },
    );
  };

  return (
    <ProtectedRoute
      isOwner={context?.isOwner}
      isLoading={isLoading}
      fallbackPath={`/jobs/${params.jobId}`}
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
          <ShipLookup onShipSelected={(id) => setShipId(id)} />
          <Button
            disabled={isPending || !shipId}
            className="col-start-1 w-full md:col-start-2 md:w-[80%] ml-auto"
          >
            Save
          </Button>
        </form>
      </div>
    </ProtectedRoute>
  );
};

export default EditJob;
