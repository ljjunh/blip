import type { ComponentPropsWithRef } from "react";

type ButtonVariant = "primary" | "secondary";
type ButtonDisplay = "block" | "inline";

type ButtonStyle = {
  variant?: ButtonVariant;
  display?: ButtonDisplay;
};

type ButtonProps = Omit<ComponentPropsWithRef<"button">, "className"> &
  ButtonStyle;

const VARIANT_CLASS: Record<ButtonVariant, string> = {
  primary: "bg-brand text-on-brand enabled:active:bg-brand-pressed",
  secondary: "bg-floated text-primary",
};

export function buttonClass({
  variant = "primary",
  display = "block",
}: ButtonStyle = {}) {
  return `inline-block rounded-lg px-5 py-4 text-center text-t5 font-semibold enabled:cursor-pointer disabled:bg-disabled disabled:text-disabled ${
    VARIANT_CLASS[variant]
  } ${display === "block" ? "w-full" : ""}`;
}

export function Button({
  variant,
  display,
  type = "button",
  ...rest
}: ButtonProps) {
  return (
    <button
      type={type}
      className={buttonClass({ variant, display })}
      {...rest}
    />
  );
}
