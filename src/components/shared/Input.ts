export interface InputProps {
  id: string;
  label: string;
  placeholder?: string;
  type?: string;
  value?: string;
  readOnly?: boolean;
  helperText?: string;
}

export interface InputField {
  container: HTMLDivElement;
  label: HTMLLabelElement;
  input: HTMLInputElement;
  helper: HTMLParagraphElement | null;
  setText(text: { label?: string; placeholder?: string; helperText?: string }): void;
}

export function createInput(props: InputProps): InputField {
  const container = document.createElement("div");
  container.className = "field";

  const label = document.createElement("label");
  label.className = "field-label";
  label.setAttribute("for", props.id);
  label.textContent = props.label;

  const input = document.createElement("input");
  input.id = props.id;
  input.className = "field-input";
  input.type = props.type ?? "text";
  input.placeholder = props.placeholder ?? "";
  input.value = props.value ?? "";
  input.readOnly = props.readOnly ?? false;

  container.append(label, input);

  let helper: HTMLParagraphElement | null = null;
  if (props.helperText) {
    helper = document.createElement("p");
    helper.className = "field-help";
    helper.textContent = props.helperText;
    container.append(helper);
  }

  return {
    container,
    label,
    input,
    helper,
    setText(text) {
      if (typeof text.label === "string") {
        label.textContent = text.label;
      }
      if (typeof text.placeholder === "string") {
        input.placeholder = text.placeholder;
      }
      if (typeof text.helperText === "string" && helper) {
        helper.textContent = text.helperText;
      }
    },
  };
}
