import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import countryList from "react-select-country-list";
import { cn, yearOptions } from "@/lib/utils";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import axios from "axios";
import { useNavigate } from "react-router";
import { useAuth, useMe } from "@/hooks/use_auth";
import type { FieldConfig } from "@/types";
import Loader from "@/components/loader";
import { Button } from "@/components/ui/button";
import RenderField from "@/components/inputs/render_field";

const CompanySchema = z.object({
  name: z.string().min(1, { error: "cannot be less than one character" }),
  imo: z
    .string()
    .min(7, { error: "cannot be less than 7 digits" })
    .max(7, { error: "cannot be more than 7 digits" })
    .optional(),
  email: z.email().optional(),
  phone: z.string().optional(),
  year: z.string().optional(),
  website: z.string().optional(),
  countryCode: z.string().optional(),
  address: z.string().optional(),
  // status: z.string().optional(),
  description: z.string().optional(),
});
type CompanyFormData = z.infer<typeof CompanySchema>;

// type FieldConfig = {
//   label: string;
//   type?: "input" | "textarea" | "select";
//   placeholder?: string;
//   inputType?: string;
//   options?: { value: string; label: string }[];
//   colSpan?: number;
// };
const COUNTRY_OPTIONS = countryList().getData();
const fieldConfig: Record<keyof CompanyFormData, FieldConfig> = {
  name: {
    label: "Company Name",
    type: "input",
    placeholder: "e.g. MSC Shipping",
  },
  imo: {
    label: "IMO Number",
    type: "input",
    placeholder: "7 digit IMO number",
  },
  email: { label: "Email", type: "input", inputType: "email" },
  phone: { label: "Phone Number", type: "input", inputType: "tel" },
  year: {
    label: "Year Founded",
    type: "select",
    placeholder: "...Select year",
    options: yearOptions(),
  },
  website: { label: "Website", type: "input", inputType: "url" },
  countryCode: {
    label: "Country",
    type: "select",
    placeholder: "...United Arab Emirates",
    options: COUNTRY_OPTIONS,
  },
  address: { label: "Address", type: "input" },
  // status: {
  //   label: "Status",
  //   type: "select",
  //   options: [
  //     { value: "ACTIVE", label: "Active" },
  //     { value: "INACTIVE", label: "Inactive" },
  //     { value: "MERGED", label: "Merged" },
  //   ],
  //   placeholder: "...Active",
  // },
  description: { label: "Description", type: "textarea", colSpan: 2 },
};

const CreateCompany = () => {
  // const { user } = useAuth();
  const { data: me, isLoading } = useMe();
  const navigate = useNavigate();

  // if (!user) return <Loader />;
  if (isLoading || !me) return <Loader />;

  useEffect(() => {
    // if (user.hasProfile) {
    //   navigate(`/company/${user.id}`);
    // }
    if (me.user.companyId) {
      navigate(`/company/${me.user.companyId}`);
    }
  }, []);

  const [loading, setLoading] = useState(false);
  const { control, handleSubmit } = useForm({
    resolver: zodResolver(CompanySchema),
    mode: "all",
    defaultValues: {
      name: "",
      imo: "",
      email: "",
      phone: "",
      website: "",
      countryCode: "",
      address: "",
      // status: "",
      description: "",
    },
  });

  const onSubmit = async (data: CompanyFormData) => {
    setLoading(true);

    try {
      await axios.post("/companies", {
        ...data,
        year: data.year ? parseInt(data.year) : null,
        status: "INACTIVE",
        userId: me.user.id,
      });
    } catch (err) {
      console.log(err);
      if (axios.isAxiosError(err)) {
        toast.error(err.response?.data.message);
      }

      toast.error("something went wrong");
    } finally {
      navigate(0);
      setLoading(false);
    }
  };

  return (
    <div className="container mx-auto max-w-3xl min-h-screen my-5 h-screen">
      <h1 className="text-primary font-semibold text-center my-5 text-xl">
        Complete your company profile
      </h1>
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="grid grid-cols-2 gap-4 my-5 h-fit"
      >
        {(Object.keys(CompanySchema.shape) as (keyof CompanyFormData)[]).map(
          (field) => (
            <RenderField
              key={field}
              fieldKey={field}
              control={control}
              config={fieldConfig[field]}
              parentClass={cn(
                "",
                field === "description"
                  ? "col-span-full"
                  : "col-span-full md:col-span-1",
              )}
              textareaClass="h-[215px]"
            />
          ),
        )}
        <Button
          className="col-start-1 w-full md:col-start-2 md:w-[80%] ml-auto"
          disabled={loading}
        >
          Save
        </Button>
      </form>
    </div>
  );
};

export default CreateCompany;
