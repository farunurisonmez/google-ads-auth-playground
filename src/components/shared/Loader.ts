export interface LoaderComponent {
  element: HTMLDivElement;
  setVisible(isVisible: boolean): void;
  setText(text: string): void;
}

export function createLoader(initialText = "Isleniyor..."): LoaderComponent {
  const element = document.createElement("div");
  element.className = "loader-overlay";
  element.setAttribute("aria-hidden", "true");

  const spinner = document.createElement("div");
  spinner.className = "loader-spinner";

  const text = document.createElement("span");
  text.className = "loader-text";
  text.textContent = initialText;

  element.append(spinner, text);

  return {
    element,
    setVisible(isVisible: boolean) {
      element.classList.toggle("is-visible", isVisible);
      element.setAttribute("aria-hidden", String(!isVisible));
    },
    setText(nextText: string) {
      text.textContent = nextText;
    },
  };
}
