import type { GoogleAdsAccount } from "../services/GoogleAdsService";
import type { AccountListTranslations } from "../types/i18n";
import { createButton } from "./shared/Button";

type SelectHandler = (account: GoogleAdsAccount) => void;

const DEFAULT_TEXT: AccountListTranslations = {
  title: "Accessible Accounts",
  backButton: "Back",
  subtitle: "Select the account you want to work with.",
  emptyState: "No accessible accounts were found.",
  unknownAccountName: "Unknown Account",
};

export class AccountListView {
  private readonly root: HTMLDivElement;
  private readonly titleElement: HTMLHeadingElement;
  private readonly subtitleElement: HTMLParagraphElement;
  private readonly backButton: HTMLButtonElement;
  private readonly listElement: HTMLUListElement;
  private selectHandler: SelectHandler = () => {};
  private backHandler: () => void = () => {};
  private text: AccountListTranslations = DEFAULT_TEXT;

  constructor() {
    this.root = document.createElement("div");
    this.root.className = "accounts-view";

    const header = document.createElement("div");
    header.className = "view-header";

    this.titleElement = document.createElement("h2");
    this.titleElement.className = "panel-title";

    this.backButton = createButton({
      label: DEFAULT_TEXT.backButton,
      variant: "ghost",
    });
    this.backButton.addEventListener("click", () => {
      this.backHandler();
    });

    header.append(this.titleElement, this.backButton);

    this.subtitleElement = document.createElement("p");
    this.subtitleElement.className = "muted-text";

    this.listElement = document.createElement("ul");
    this.listElement.className = "accounts-list";

    this.root.append(header, this.subtitleElement, this.listElement);
    this.setTranslations(DEFAULT_TEXT);
  }

  public getElement(): HTMLElement {
    return this.root;
  }

  public setTranslations(text: AccountListTranslations): void {
    this.text = text;
    this.titleElement.textContent = text.title;
    this.subtitleElement.textContent = text.subtitle;
    this.backButton.textContent = text.backButton;
  }

  public onSelectAccount(handler: SelectHandler): void {
    this.selectHandler = handler;
  }

  public onBack(handler: () => void): void {
    this.backHandler = handler;
  }

  public render(accounts: GoogleAdsAccount[]): void {
    this.listElement.innerHTML = "";

    if (accounts.length === 0) {
      const empty = document.createElement("li");
      empty.className = "empty-state";
      empty.textContent = this.text.emptyState;
      this.listElement.append(empty);
      return;
    }

    for (const account of accounts) {
      const listItem = document.createElement("li");

      const button = document.createElement("button");
      button.type = "button";
      button.className = "account-row";
      button.addEventListener("click", () => {
        this.selectHandler(account);
      });

      const left = document.createElement("div");
      left.className = "account-meta";

      const name = document.createElement("p");
      name.className = "account-name";
      name.textContent = account.name || this.text.unknownAccountName;

      const subtitle = document.createElement("p");
      subtitle.className = "account-subtitle";
      subtitle.textContent = account.role || account.resourceName;

      left.append(name, subtitle);

      const id = document.createElement("span");
      id.className = "account-id";
      id.textContent = account.formattedId;

      button.append(left, id);
      listItem.append(button);
      this.listElement.append(listItem);
    }
  }
}
