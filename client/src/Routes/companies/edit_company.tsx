import { useAuth, useMe } from "@/hooks/use_auth";
import { zodResolver } from "@hookform/resolvers/zod";
import axios from "axios";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";
import { useNavigate, useParams } from "react-router";
import * as z from "zod";
import RenderField from "../../components/inputs/render_field";
import type { FieldConfig } from "@/types";
import countryList from "react-select-country-list";
import Loader from "../../components/loader";
import { Button } from "../../components/ui/button";
import { cn, yearOptions } from "@/lib/utils";
import {
  useCompany,
  useCompanyByUserId,
  useCompanyContext,
  useUpdateCompany,
} from "@/hooks/use_companies";
import ProtectedRoute from "../protected_route";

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
  status: z.string().optional(),
  description: z.string().optional(),
});
type CompanyFormData = z.infer<typeof CompanySchema>;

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
    options: countryList().getData(),
  },
  address: { label: "Address", type: "input" },
  status: {
    label: "Status",
    type: "select",
    options: [
      { value: "ACTIVE", label: "Active" },
      { value: "INACTIVE", label: "Inactive" },
      { value: "MERGED", label: "Merged" },
    ],
    placeholder: "...Active",
  },
  description: { label: "Description", type: "textarea", colSpan: 2 },
};

const EditCompany = () => {
  const params = useParams();
  // const { user } = useAuth();
  // const { data: me, isLoading } = useMe();
  // const { data: company } = useCompanyByUserId(params.userId!);
  // const { data: company } = useCompany(me?.user.companyId!);
  const { data: context, isLoading } = useCompanyContext(params.companyId!);
  const { mutate: updateCompany, isPending } = useUpdateCompany(
    params.companyId!,
  );
  const company = context?.company;
  const navigate = useNavigate();

  // if (!user) return <Loader />;

  // if (isLoading || !me) return <Loader />;

  const { control, handleSubmit, reset } = useForm({
    resolver: zodResolver(CompanySchema),
    mode: "all",
    defaultValues: {
      name: "",
      imo: "",
      email: "",
      phone: "",
      year: "",
      website: "",
      countryCode: "",
      address: "",
      status: "",
      description: "",
    },
  });

  useEffect(() => {
    console.log("COMPANY IS", company);
    if (company) {
      reset({
        name: company.name,
        imo: company.imo ?? "",
        email: company.email ?? "",
        phone: company.phone ?? "",
        year: String(company.year) ?? "",
        website: company.website ?? "",
        countryCode: company.countryCode ?? "",
        address: company.address ?? "",
        status: company.status ?? "",
        description: company.description ?? "",
      });
    }
  }, [company]);

  const onSubmit = async (data: CompanyFormData) => {
    updateCompany(
      {
        ...data,
        status: data.status ? data.status : company?.status,
        year: data.year ? parseInt(data.year) : undefined,
      },
      {
        onSuccess: () => {
          toast.success("Company updated!");
          navigate(`/companies/${params.companyId}`);
        },
        onError: (err) => {
          toast.error("Failed to update company");
          console.log(err);
        },
      },
    );
  };

  return (
    <ProtectedRoute
      isOwner={context?.isOwner}
      isLoading={isLoading}
      fallbackPath={`/companies/${params.companyId}`}
    >
      <div className="container mx-auto max-w-3xl px-4 min-h-fit my-5 h-screen">
        <h1 className="text-primary font-semibold my-5 text-xl">
          Edit {company?.name} profile
        </h1>
        <form
          onSubmit={handleSubmit(onSubmit)}
          className="grid grid-cols-1 md:grid-cols-2 gap-4 my-5 h-fit"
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
            disabled={isPending}
          >
            Save
          </Button>
        </form>
      </div>
    </ProtectedRoute>
  );
};

export default EditCompany;
