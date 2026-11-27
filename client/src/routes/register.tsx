import { Link, createFileRoute } from "@tanstack/react-router";
import { AuthCard } from "~/components/auth/AuthCard";
import { GoogleButton } from "~/components/auth/GoogleButton";
import { RegisterForm } from "~/components/auth/RegisterForm";
import { useRedirectIfAuthed } from "~/hooks/useRedirectIfAuthed";

export const Route = createFileRoute("/register")({ component: RegisterPage });

function RegisterPage() {
  useRedirectIfAuthed();
  return (
    <AuthCard title="Create your account" subtitle="Start tracking properties, buyers and sellers." footer={<>Already registered? <Link to="/login">Log in</Link></>}>
      <GoogleButton />
      <RegisterForm />
    </AuthCard>
  );
}
