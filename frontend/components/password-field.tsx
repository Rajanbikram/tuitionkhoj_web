"use client";

import { useState } from "react";
import { EyeIcon, EyeOffIcon } from "./icons";
import TextField from "./text-field";

type PasswordFieldProps = Omit<
  React.ComponentProps<typeof TextField>,
  "type" | "action"
>;

export default function PasswordField(props: PasswordFieldProps) {
  const [visible, setVisible] = useState(false);

  return (
    <TextField
      {...props}
      type={visible ? "text" : "password"}
      action={
        <button
          type="button"
          onClick={() => setVisible(!visible)}
          aria-label={visible ? "Hide password" : "Show password"}
          className="flex h-full cursor-pointer items-center px-4 text-slate-400 hover:text-slate-600"
        >
          {visible ? <EyeOffIcon /> : <EyeIcon />}
        </button>
      }
    />
  );
}
