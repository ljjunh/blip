import type { ComponentPropsWithRef } from "react";

type ButtonVariant = "primary" | "secondary";
type ButtonDisplay = "block" | "inline";

type ButtonProps = Omit<ComponentPropsWithRef<"button">, "className"> & {
  variant?: ButtonVariant;
  display?: ButtonDisplay;
};

const VARIANT_CLASS: Record<ButtonVariant, string> = {
  primary: "bg-brand text-on-brand enabled:active:bg-brand-pressed",
  secondary: "bg-floated text-primary",
};

export function Button({
  variant = "primary",
  display = "block",
  type = "button",
  ...rest
}: ButtonProps) {
  return (
    <button
      type={type}
      className={`rounded-lg px-5 py-4 text-t5 font-semibold enabled:cursor-pointer disabled:bg-disabled disabled:text-disabled ${
        VARIANT_CLASS[variant]
      } ${display === "block" ? "w-full" : ""}`}
      {...rest}
    />
  );
}
