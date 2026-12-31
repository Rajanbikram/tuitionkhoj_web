import type { Metadata } from "next";
import AuthCard from "@/auth/components/auth-card";
import ForgetPasswordForm from "@/auth/components/forget-password-form";

export const metadata: Metadata = { title: "Forgot password" };

export default function Page() {
  return (
    <AuthCard
      eyebrow="Forgot password"
      description="Enter your email and we will send you a link to reset it"
    >
      <ForgetPasswordForm />
    </AuthCard>
  );
}
