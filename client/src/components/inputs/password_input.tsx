import React, { useState } from "react";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "../ui/input-group";
import { Button } from "../ui/button";
import { Eye, EyeOffIcon } from "lucide-react";

type PasswordInputProps = React.InputHTMLAttributes<HTMLInputElement> & {};

const PasswordInput = React.forwardRef<HTMLInputElement, PasswordInputProps>(
  ({ ...props }, ref) => {
    const [showPassword, setShowPassword] = useState(false);
    return (
      <InputGroup>
        <InputGroupInput
          ref={ref}
          type={showPassword ? "text" : "password"}
          placeholder="Enter password"
          {...props}
        />
        <InputGroupAddon align={"inline-end"}>
          <Button
            variant={"ghost"}
            size={"icon-sm"}
            type="button"
            onClick={() => setShowPassword((prev) => !prev)}
          >
            {showPassword ? <Eye /> : <EyeOffIcon />}
          </Button>
        </InputGroupAddon>
      </InputGroup>
    );
  },
);

export default PasswordInput;
