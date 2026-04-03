import type { AppTheme } from "../types/theme";

export class ThemeService {
  private readonly documentRef: Document;

  constructor(documentRef: Document = document) {
    this.documentRef = documentRef;
  }

  public applyTheme(theme: AppTheme): void {
    this.documentRef.documentElement.dataset.theme = theme;
  }

  public toggleTheme(currentTheme: AppTheme): AppTheme {
    return currentTheme === "dark" ? "light" : "dark";
  }

  public static toSupportedTheme(value: string | null | undefined): AppTheme | null {
    if (value === "light" || value === "dark") {
      return value;
    }
    return null;
  }

  public static resolveFromSystem(): AppTheme {
    try {
      return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
    } catch {
      return "light";
    }
  }
}
