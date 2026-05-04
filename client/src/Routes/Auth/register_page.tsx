import Input from "../../components/inputs/input";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import axios from "axios";
import { useAuth } from "../../hooks/use_auth";
import { useState } from "react";
import { Link } from "react-router";

const RegisterSchema = z.object({
  email: z.email({ error: "Provide an email" }),
  password: z
    .string()
    .min(6, { error: "Password should be at least 6 characters" }),
  consent: z.literal(true, { error: "You must consent to being watched" }),
});
type RegisterFormData = z.infer<typeof RegisterSchema>;

const RegisterPage = () => {
  const { signUp } = useAuth();
  const [loading, setLoading] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({ resolver: zodResolver(RegisterSchema) });

  const onSubmit = async (validData: RegisterFormData) => {
    setLoading(true);
    try {
      // await signUp(validData);
      setLoading(false);
      // TODO: handle routing
    } catch (err) {
      if (axios.isAxiosError(err)) {
        console.log(err.response?.data.message);
      }
      console.log(err);
      setLoading(false);
    }
  };

  return (
    <div className="h-full w-full flex flex-col items-center justify-center">
      <div className="flex flex-col items-start justify-center mb-4 w-[20rem]">
        <h1 className="text-left text-2xl font-semibold text-primary">
          Register
        </h1>
        <p className="text-sm text-primary/80">
          Register to become one of the most requested Bhaara
        </p>
      </div>
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="border py-4 px-8 h-100 flex flex-col items-center rounded-lg border-text/20"
      >
        <Input
          label="Email"
          htmlName="email"
          type="email"
          placeholder="example@example.com"
          error={errors.email}
          {...register("email", { required: true })}
        />
        <Input
          label="Password"
          htmlName="password"
          type="password"
          error={errors.password}
          {...register("password", { required: true })}
        />
        <Input
          type="checkbox"
          htmlName="terms"
          label="I consent to being watched!"
          parentClass="relative mt-auto flex flex-row-reverse items-center justify-center"
          inputClass="p-0 w-4 h-4 mr-4"
          labelClass="text-md"
          error={errors.consent}
          errorClass="absolute bottom-5 w-full mx mx-auto"
          {...register("consent", { required: true })}
        />
        <button
          disabled={loading}
          className="w-full py-2 bg-primary text-background rounded-md hover:bg-primary/20 transition duration-200 font-semibold cursor-pointer disabled:opacity-20"
        >
          Create Account!
        </button>
        <p>
          Have an account?
          <Link to={"/login"} className="text-primary hover:text-primary/80">
            {" "}
            Sign in
          </Link>
        </p>
      </form>
    </div>
  );
};

export default RegisterPage;
