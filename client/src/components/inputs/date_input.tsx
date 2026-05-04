import { useState } from "react";
import { Button } from "../ui/button";
import { Popover, PopoverContent, PopoverTrigger } from "../ui/popover";
import { formatDate } from "date-fns";
import { ChevronDownIcon } from "lucide-react";
import { Calendar } from "../ui/calendar";
import React from "react";
import { Field, FieldLabel } from "../ui/field";
import type { OnSelectHandler } from "react-day-picker";

type DateInputProps = React.ComponentProps<typeof Calendar> & {
  label?: string;
  value?: Date;
  onValueChange?: OnSelectHandler<Date>;
};

const DateInput = React.forwardRef<typeof Calendar, DateInputProps>(
  ({ label, value, onValueChange, ...props }, ref) => {
    return (
      <Field>
        <FieldLabel>{label}</FieldLabel>
        <Popover>
          <PopoverTrigger asChild>
            <Button
              variant={"outline"}
              data-empty={!value}
              className="w-full justify-between text-left font-normal"
            >
              {value ? formatDate(value, "PPP") : <span>Pick a date</span>}
              <ChevronDownIcon />
            </Button>
          </PopoverTrigger>
          <PopoverContent className="w-auto p-0" align="start">
            <Calendar />
          </PopoverContent>
        </Popover>
      </Field>
    );
  },
);

export default DateInput;
