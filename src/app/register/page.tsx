import type { Metadata } from "next";
import { AuthPageShell } from "@/components/auth-page-shell";
import { AuthForm } from "@/components/auth-form";

export const metadata: Metadata = { title: "Register" };

export default function RegisterPage() {
  return (
    <AuthPageShell>
      <AuthForm mode="register" />
    </AuthPageShell>
  );
}
