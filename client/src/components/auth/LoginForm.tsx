import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "~/components/ui/Button";
import { Field } from "~/components/ui/Field";
import { useLogin } from "~/hooks/useAuth";
import { loginFormSchema, type LoginFormValues } from "~/schemas/auth";

export function LoginForm() {
  const { register, handleSubmit, formState: { errors } } = useForm<LoginFormValues>({ resolver: zodResolver(loginFormSchema) });
  const login = useLogin();

  return (
    <form className="stack" onSubmit={handleSubmit((v) => login.mutate(v))} noValidate>
      <Field label="Email" error={errors.email?.message}>
        <input className="input" type="email" autoComplete="email" {...register("email")} />
      </Field>
      <Field label="Password" error={errors.password?.message}>
        <input className="input" type="password" autoComplete="current-password" {...register("password")} />
      </Field>
      {login.error && <p className="form-error" role="alert">{login.error.message}</p>}
      <Button type="submit" loading={login.isPending}>Log in</Button>
    </form>
  );
}
