"use client";

import { useId, type ComponentProps } from "react";
import { cn } from "@/lib/utils";

type TextInputProps = ComponentProps<"input"> & {
  label: string;
  hint?: string;
  error?: string;
};

export function TextInput({ label, hint, error, id, className, ...props }: TextInputProps) {
  const generatedId = useId();
  const inputId = id ?? generatedId;
  const hintId = hint ? `${inputId}-hint` : undefined;
  const errorId = error ? `${inputId}-error` : undefined;

  return (
    <div className={cn("flex flex-col gap-1.5", className)}>
      <label htmlFor={inputId} className="text-sm font-semibold text-text">
        {label}
      </label>
      <input
        id={inputId}
        aria-invalid={error ? true : undefined}
        aria-describedby={cn(hintId, errorId) || undefined}
        className={cn(
          "min-h-11 rounded-xl border bg-white px-4 text-base text-text placeholder:text-grey-500",
          "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-dark",
          error ? "border-error" : "border-grey-500",
        )}
        {...props}
      />
      {hint && (
        <p id={hintId} className="text-sm text-contrast-text">
          {hint}
        </p>
      )}
      {error && (
        <p id={errorId} className="text-sm text-error">
          {error}
        </p>
      )}
    </div>
  );
}
