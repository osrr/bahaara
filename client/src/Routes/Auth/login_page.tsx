import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import Input from "../../components/inputs/input";
import * as z from "zod";
import { useState } from "react";
import { useAuth } from "../../hooks/use_auth";
import { Link } from "react-router";

const LoginSchema = z.object({
  email: z.email({ error: "Provide an email" }),
  password: z.string({}),
});
export type LoginFormData = z.infer<typeof LoginSchema>;

const LoginPage = () => {
  const { logIn } = useAuth();
  const [loading, setLoading] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({ resolver: zodResolver(LoginSchema) });

  const onSubmit = async (validData: LoginFormData) => {
    setLoading(true);

    try {
      await logIn(validData);
      setLoading(false);
    } catch (err) {
      console.log(err);
      setLoading(false);
    }
  };

  return (
    <div className="h-full w-full flex flex-col items-center justify-center">
      <div className="flex flex-col items-start justify-center mb-4 w-[20rem]">
        <h1 className="text-left text-2xl font-semibold text-primary">Login</h1>
        <p className="text-sm text-primary/80">
          Login to see what new jobs are available.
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
        <button
          disabled={loading}
          className="w-full py-2 bg-primary rounded-md text-background hover:bg-primary/80 transition duration-200 font-semibold cursor-pointer mt-auto disabled:opacity-10"
        >
          Login
        </button>
        <p>
          Don't have an account?
          <Link to={"/register"} className="text-primary hover:text-primary/80">
            {" "}
            Sign up
          </Link>
        </p>
      </form>
    </div>
  );
};

export default LoginPage;
