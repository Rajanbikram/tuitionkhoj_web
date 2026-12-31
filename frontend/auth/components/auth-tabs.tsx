"use client";

import { useState } from "react";
import LoginForm from "./login-form";
import RegisterForm from "./register-form";

const tabs = [
  { id: "login", label: "Login" },
  { id: "register", label: "Register" },
] as const;

export default function AuthTabs() {
  const [active, setActive] = useState<(typeof tabs)[number]["id"]>("login");

  return (
    <>
      <div
        role="tablist"
        aria-label="Login or register"
        className="grid grid-cols-2 border-b border-line"
      >
        {tabs.map(({ id, label }) => (
          <button
            key={id}
            type="button"
            role="tab"
            id={`${id}-tab`}
            aria-selected={active === id}
            aria-controls="auth-panel"
            onClick={() => setActive(id)}
            className="-mb-px h-14 cursor-pointer border-b-2 border-transparent font-medium text-muted outline-none hover:text-ink focus-visible:bg-brand-soft aria-selected:border-brand aria-selected:font-semibold aria-selected:text-brand-dark"
          >
            {label}
          </button>
        ))}
      </div>

      <div
        role="tabpanel"
        id="auth-panel"
        aria-labelledby={`${active}-tab`}
        className="px-6 py-8 sm:px-[34px]"
      >
        {active === "login" ? (
          <LoginForm onRegister={() => setActive("register")} />
        ) : (
          <RegisterForm onLogin={() => setActive("login")} />
        )}
      </div>
    </>
  );
}
