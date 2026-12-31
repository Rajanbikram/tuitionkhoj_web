"use client";

import { classValidatorResolver } from "@hookform/resolvers/class-validator";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { ForgetPasswordDto } from "@/auth/dto/forget-password.dto";
import { MailIcon } from "@/components/icons";
import SubmitButton from "@/components/submit-button";
import TextField from "@/components/text-field";

const resolver = classValidatorResolver(ForgetPasswordDto);

export default function ForgetPasswordForm() {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ForgetPasswordDto>({
    resolver,
    defaultValues: { email: "" },
  });

  const onSubmit = () => {
    alert("Ready to send to backend");
  };

  return (
    <form noValidate onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      <TextField
        label="Email Address"
        type="email"
        autoComplete="email"
        icon={<MailIcon />}
        error={errors.email?.message}
        {...register("email")}
      />

      <SubmitButton disabled={isSubmitting}>Send Reset Link</SubmitButton>

      <p className="pt-2 text-center text-[13px] text-muted">
        Remembered it?{" "}
        <Link
          href="/"
          className="font-semibold text-brand hover:text-brand-dark"
        >
          Back to Login
        </Link>
      </p>
    </form>
  );
}
