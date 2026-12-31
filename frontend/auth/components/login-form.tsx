"use client";

import { classValidatorResolver } from "@hookform/resolvers/class-validator";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { LoginDto } from "@/auth/dto/login.dto";
import CheckboxField from "@/components/checkbox-field";
import { LockIcon, MailIcon } from "@/components/icons";
import PasswordField from "@/components/password-field";
import SubmitButton from "@/components/submit-button";
import TextField from "@/components/text-field";

const resolver = classValidatorResolver(LoginDto);

export default function LoginForm({ onRegister }: { onRegister: () => void }) {
  const router = useRouter();
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginDto>({
    resolver,
    defaultValues: { email: "", password: "", rememberMe: false },
  });

  const onSubmit = () => {
    alert("Ready to send to backend");
    router.push("/home");
  };

  return (
    // noValidate: the DTO checks the form, not the browser.
    <form noValidate onSubmit={handleSubmit(onSubmit)} className="space-y-5">
      <header className="text-center">
        <h1 className="text-2xl font-bold">Welcome Back</h1>
        <p className="mt-1 text-sm text-muted">
          Please enter your credentials to access your portal
        </p>
      </header>

      <TextField
        label="Email Address"
        type="email"
        autoComplete="email"
        icon={<MailIcon />}
        error={errors.email?.message}
        {...register("email")}
      />
      <PasswordField
        label="Password"
        autoComplete="current-password"
        icon={<LockIcon />}
        error={errors.password?.message}
        {...register("password")}
      />

      <div className="flex items-center justify-between text-[13px]">
        <CheckboxField {...register("rememberMe")}>Remember me</CheckboxField>
        <Link
          href="/forget-password"
          className="font-semibold text-brand hover:text-brand-dark"
        >
          Forgot Password?
        </Link>
      </div>

      <SubmitButton disabled={isSubmitting}>Login</SubmitButton>

      <p className="pt-3 text-center text-[13px] text-muted">
        New here?{" "}
        <button
          type="button"
          onClick={onRegister}
          className="cursor-pointer font-semibold text-brand hover:text-brand-dark"
        >
          Register
        </button>
      </p>
    </form>
  );
}
