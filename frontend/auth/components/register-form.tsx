"use client";

import { classValidatorResolver } from "@hookform/resolvers/class-validator";
import { useForm, useWatch } from "react-hook-form";
import { RegisterDto } from "@/auth/dto/register.dto";
import CheckboxField from "@/components/checkbox-field";
import {
  ArrowRightIcon,
  GraduationCapIcon,
  LockIcon,
  MailIcon,
  ShieldIcon,
  TutorIcon,
  UserIcon,
} from "@/components/icons";
import PasswordField from "@/components/password-field";
import PhoneField from "@/components/phone-field";
import SubmitButton from "@/components/submit-button";
import TextField from "@/components/text-field";

const resolver = classValidatorResolver(RegisterDto);

const roles = {
  student: {
    label: "Student",
    purpose: "to request personalized home & online tuition",
    Icon: GraduationCapIcon,
  },
  tutor: {
    label: "Tutor",
    purpose: "to teach students at home & online",
    Icon: TutorIcon,
  },
};

export default function RegisterForm({ onLogin }: { onLogin: () => void }) {
  const {
    register,
    handleSubmit,
    control,
    formState: { errors, isSubmitting },
  } = useForm<RegisterDto>({
    resolver,
    defaultValues: {
      role: "student",
      name: "",
      email: "",
      countryCode: "+977",
      phoneNumber: "",
      password: "",
      confirmPassword: "",
      agreeToTerms: false,
    },
  });
  const role = roles[useWatch({ control, name: "role" })];

  const onSubmit = () => {
    alert("Ready to send to backend");
  };

  return (
    <form noValidate onSubmit={handleSubmit(onSubmit)}>
      <header className="text-center">
        <h1 className="text-2xl font-bold">Create Account</h1>
        <p className="mt-1 text-sm text-muted">
          Register as a{" "}
          <span className="font-medium text-brand-dark">{role.label}</span>{" "}
          {role.purpose}
        </p>
      </header>

      <fieldset className="mt-6 grid grid-cols-2 rounded-2xl bg-slate-100 p-1.5">
        <legend className="sr-only">Account type</legend>
        {Object.entries(roles).map(([value, { label, Icon }]) => (
          <label
            key={value}
            className="flex h-9.5 cursor-pointer items-center justify-center gap-2 rounded-xl text-sm font-medium text-muted has-checked:bg-white has-checked:font-semibold has-checked:text-brand-dark has-checked:shadow-sm has-focus-visible:ring-2 has-focus-visible:ring-brand"
          >
            <input
              type="radio"
              value={value}
              className="sr-only"
              {...register("role")}
            />
            <Icon className="size-4.5" />
            {label}
          </label>
        ))}
      </fieldset>

      <div className="mt-6 space-y-4">
        <TextField
          label="Full Name"
          autoComplete="name"
          icon={<UserIcon />}
          error={errors.name?.message}
          {...register("name")}
        />
        <TextField
          label="Email Address"
          type="email"
          autoComplete="email"
          icon={<MailIcon />}
          error={errors.email?.message}
          {...register("email")}
        />
        <PhoneField
          label="Phone Number"
          placeholder="9801234567"
          error={errors.phoneNumber?.message ?? errors.countryCode?.message}
          countryCodeProps={register("countryCode")}
          {...register("phoneNumber")}
        />
        <PasswordField
          label="Password"
          autoComplete="new-password"
          icon={<LockIcon />}
          error={errors.password?.message}
          {...register("password", { deps: "confirmPassword" })}
        />
        <PasswordField
          label="Confirm Password"
          autoComplete="new-password"
          icon={<ShieldIcon />}
          error={errors.confirmPassword?.message}
          {...register("confirmPassword")}
        />

        <CheckboxField
          error={errors.agreeToTerms?.message}
          {...register("agreeToTerms")}
        >
          I agree to the{" "}
          {/* TODO: point these at the real pages once they exist. */}
          <a href="#" className="font-medium text-brand-dark hover:underline">
            Terms
          </a>{" "}
          &amp;{" "}
          <a href="#" className="font-medium text-brand-dark hover:underline">
            Privacy Policy
          </a>
        </CheckboxField>
      </div>

      <div className="mt-6">
        <SubmitButton disabled={isSubmitting}>
          Register as {role.label}
          <ArrowRightIcon className="size-4.5" />
        </SubmitButton>
      </div>

      <p className="mt-6 text-center text-sm text-muted">
        Already have an account?{" "}
        <button
          type="button"
          onClick={onLogin}
          className="cursor-pointer font-semibold text-brand-dark hover:underline"
        >
          Login
        </button>
      </p>
    </form>
  );
}
