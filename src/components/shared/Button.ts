export type ButtonVariant = "primary" | "secondary" | "ghost" | "danger";

export interface ButtonProps {
  label: string;
  type?: "button" | "submit";
  variant?: ButtonVariant;
  disabled?: boolean;
  className?: string;
}

export function createButton(props: ButtonProps): HTMLButtonElement {
  const button = document.createElement("button");
  button.type = props.type ?? "button";
  button.textContent = props.label;
  button.disabled = props.disabled ?? false;
  button.className = [
    "btn",
    variantClassMap[props.variant ?? "secondary"],
    props.className ?? "",
  ]
    .filter((className) => className.length > 0)
    .join(" ");

  return button;
}

const variantClassMap: Record<ButtonVariant, string> = {
  primary: "btn-primary",
  secondary: "btn-secondary",
  ghost: "btn-ghost",
  danger: "btn-danger",
};
