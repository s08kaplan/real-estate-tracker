import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "~/components/ui/Button";
import { Field } from "~/components/ui/Field";
import { useRegister } from "~/hooks/useAuth";
import { registerFormSchema, type RegisterFormValues } from "~/schemas/auth";

export function RegisterForm() {
  const { register, handleSubmit, formState: { errors } } = useForm<RegisterFormValues>({ resolver: zodResolver(registerFormSchema) });
  const signUp = useRegister();

  return (
    <form className="stack" onSubmit={handleSubmit(({ confirm: _c, ...v }) => signUp.mutate(v))} noValidate>
      <Field label="Name" error={errors.name?.message}>
        <input className="input" autoComplete="name" {...register("name")} />
      </Field>
      <Field label="Email" error={errors.email?.message}>
        <input className="input" type="email" autoComplete="email" {...register("email")} />
      </Field>
      <Field label="Password" error={errors.password?.message} hint="At least 8 characters">
        <input className="input" type="password" autoComplete="new-password" {...register("password")} />
      </Field>
      <Field label="Confirm password" error={errors.confirm?.message}>
        <input className="input" type="password" autoComplete="new-password" {...register("confirm")} />
      </Field>
      {signUp.error && <p className="form-error" role="alert">{signUp.error.message}</p>}
      <Button type="submit" loading={signUp.isPending}>Create account</Button>
    </form>
  );
}
