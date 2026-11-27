import { Link, createFileRoute } from "@tanstack/react-router";
import { AuthCard } from "~/components/auth/AuthCard";
import { GoogleButton } from "~/components/auth/GoogleButton";
import { LoginForm } from "~/components/auth/LoginForm";
import { useRedirectIfAuthed } from "~/hooks/useRedirectIfAuthed";

export const Route = createFileRoute("/login")({ component: LoginPage });

function LoginPage() {
  useRedirectIfAuthed();
  return (
    <AuthCard title="Welcome back" subtitle="Log in to manage your listings." footer={<>New here? <Link to="/register">Create an account</Link></>}>
      <GoogleButton />
      <LoginForm />
    </AuthCard>
  );
}
