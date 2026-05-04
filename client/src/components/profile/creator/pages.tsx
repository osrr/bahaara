import { useMemo, useState } from "react";
import Input from "../../inputs/input";
import { Controller } from "react-hook-form";
import countryList from "react-select-country-list";
import type { PageProps } from "./profile_form_helper";
import FileInput from "../../inputs/file_input";
import CustomSelect from "../../inputs/select";

export const BasicInfoPage = ({ register, errors }: PageProps) => (
  <div className="flex flex-col items-center">
    <Input
      htmlName="fname"
      label="First name"
      labelClass="after:content-['*'] after:text-red-500 after:ml-2"
      {...register("firstName")}
      error={errors.firstName}
      parentClass="col-span-full lg:col-start-2 lg:col-end-3"
    />
    <Input
      htmlName="lname"
      label="Last name"
      labelClass="after:content-['*'] after:text-red-500 after:ml-2"
      {...register("lastName")}
      error={errors.lastName}
      parentClass="col-span-full lg:col-start-2 lg:col-end-3"
    />
  </div>
);

export const PersonalDetailsPage = ({
  register,
  errors,
  control,
}: PageProps) => {
  const options = useMemo(() => countryList().getData(), []);
  return (
    <div className="flex flex-col items-center">
      <Controller
        name="nationality"
        control={control}
        render={({ field }) => (
          <CustomSelect
            label="Nationality"
            htmlName="nationality"
            error={errors.nationality}
            options={options}
            value={options.find((opt) => opt.value === field.value)}
            // @ts-ignore
            onChange={(selected) => field.onChange(selected?.value)}
            onBlur={field.onBlur}
          />
        )}
      />
      <Controller
        name="dob"
        control={control}
        render={({ field }) => (
          <Input
            htmlName="dob"
            type="date"
            label="Date of birth"
            error={errors.dob}
            value={
              field.value
                ? new Date(field.value).toISOString().split("T")[0]
                : ""
            }
            onChange={(e) => field.onChange(new Date(e.target.value))}
            onBlur={field.onBlur}
            max={new Date().toISOString().split("T")[-1]}
          />
        )}
      />
    </div>
  );
};

export const InfoPage = ({ register, errors, control }: PageProps) => {
  const [count, setCount] = useState(0);

  return (
    <div className="w-full flex flex-col min-w-full mb-6">
      <Controller
        name="imageUrl"
        control={control}
        render={({ field }) => (
          <FileInput
            label="Profile photo"
            accept="image"
            value={field.value}
            onChange={field.onChange}
            onBlur={field.onBlur}
            error={errors.imageUrl}
            parentClassName="mb-6"
          />
        )}
      />
      <div className="flex flex-col items-start gap-2 w-full min-w-full">
        <label htmlFor="" className="text-xl font-semibold text-primary">
          About you
        </label>
        <p className="text-sm text-primary/80 text-balance">
          A short description about you.
        </p>
        <div className="relative w-full min-w-full flex-1 border border-text/20 rounded-md px-2 focus-within:border-primary transition duration-200">
          <textarea
            className="w-full p-4 outline-none border-none focus:outline-none focus:border-none"
            rows={5}
            spellCheck
            {...register("description", {
              onChange: (e) => setCount(e.target.value.length),
            })}
          ></textarea>
          <p className="absolute text-sm bottom-5 right-5 font-medium text-text/50">
            {count} / 120
          </p>
        </div>
        {errors.description && (
          <p className="text-sm text-red-500">{errors.description.message}</p>
        )}
      </div>
    </div>
  );
};
