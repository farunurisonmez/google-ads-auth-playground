import type { GoogleAdsAccount, GoogleAdsCampaign } from "../services/GoogleAdsService";
import type { AccountDetailTranslations } from "../types/i18n";
import { createButton } from "./shared/Button";

const DEFAULT_TEXT: AccountDetailTranslations = {
  backButton: "Back To Accounts",
  selectedAccountLabel: "Selected Account",
  sectionTitle: "Campaigns and Spend",
  periodLabel: "Last 30 Days",
  emptyState: "No campaign data was found for this account in the last 30 days.",
  spendLabel: "Spend",
  clicksLabel: "Clicks",
  impressionsLabel: "Impressions",
  statusEnabled: "Enabled",
  statusPaused: "Paused",
  statusDefault: "Unknown",
  unknownAccountName: "Unknown Account",
  unknownCampaignName: "Unnamed Campaign",
};

export class AccountDetailView {
  private readonly root: HTMLDivElement;
  private readonly backButton: HTMLButtonElement;
  private readonly accountLabelElement: HTMLParagraphElement;
  private readonly accountNameElement: HTMLHeadingElement;
  private readonly accountIdElement: HTMLParagraphElement;
  private readonly sectionTitleElement: HTMLHeadingElement;
  private readonly periodInfoElement: HTMLSpanElement;
  private readonly campaignsElement: HTMLUListElement;
  private backHandler: () => void = () => {};
  private text: AccountDetailTranslations = DEFAULT_TEXT;
  private locale = "en-US";

  constructor() {
    this.root = document.createElement("div");
    this.root.className = "details-view";

    this.backButton = createButton({
      label: DEFAULT_TEXT.backButton,
      variant: "ghost",
    });
    this.backButton.addEventListener("click", () => {
      this.backHandler();
    });

    const accountCard = document.createElement("div");
    accountCard.className = "selected-account";

    this.accountLabelElement = document.createElement("p");
    this.accountLabelElement.className = "selected-account-label";

    this.accountNameElement = document.createElement("h2");
    this.accountNameElement.className = "selected-account-name";
    this.accountNameElement.textContent = "...";

    this.accountIdElement = document.createElement("p");
    this.accountIdElement.className = "selected-account-id";
    this.accountIdElement.textContent = "...";

    accountCard.append(this.accountLabelElement, this.accountNameElement, this.accountIdElement);

    const sectionHeader = document.createElement("div");
    sectionHeader.className = "view-header";

    this.sectionTitleElement = document.createElement("h3");
    this.sectionTitleElement.className = "panel-title";

    this.periodInfoElement = document.createElement("span");
    this.periodInfoElement.className = "muted-text";

    sectionHeader.append(this.sectionTitleElement, this.periodInfoElement);

    this.campaignsElement = document.createElement("ul");
    this.campaignsElement.className = "campaigns-list";

    this.root.append(this.backButton, accountCard, sectionHeader, this.campaignsElement);
    this.setTranslations(DEFAULT_TEXT, this.locale);
  }

  public getElement(): HTMLElement {
    return this.root;
  }

  public setTranslations(text: AccountDetailTranslations, locale: string): void {
    this.text = text;
    this.locale = locale;
    this.backButton.textContent = text.backButton;
    this.accountLabelElement.textContent = text.selectedAccountLabel;
    this.sectionTitleElement.textContent = text.sectionTitle;
    this.periodInfoElement.textContent = text.periodLabel;
  }

  public onBack(handler: () => void): void {
    this.backHandler = handler;
  }

  public setAccount(account: GoogleAdsAccount): void {
    this.accountNameElement.textContent = account.name || this.text.unknownAccountName;
    this.accountIdElement.textContent = account.formattedId;
  }

  public renderCampaigns(campaigns: GoogleAdsCampaign[]): void {
    this.campaignsElement.innerHTML = "";

    if (campaigns.length === 0) {
      const empty = document.createElement("li");
      empty.className = "empty-state";
      empty.textContent = this.text.emptyState;
      this.campaignsElement.append(empty);
      return;
    }

    for (const campaign of campaigns) {
      const row = document.createElement("li");
      row.className = "campaign-row";

      const top = document.createElement("div");
      top.className = "campaign-top";

      const info = document.createElement("div");
      info.className = "campaign-info";

      const name = document.createElement("p");
      name.className = "campaign-name";
      name.textContent = campaign.name || this.text.unknownCampaignName;

      const status = document.createElement("span");
      status.className = `campaign-status ${this.statusClass(campaign.status)}`;
      status.textContent = this.statusLabel(campaign.status);

      info.append(name, status);

      const spendBlock = document.createElement("div");
      spendBlock.className = "campaign-spend";

      const spendLabel = document.createElement("span");
      spendLabel.className = "muted-text";
      spendLabel.textContent = this.text.spendLabel;

      const spendValue = document.createElement("strong");
      spendValue.className = "campaign-cost";
      spendValue.textContent = this.formatCost(campaign.costMicros);

      spendBlock.append(spendLabel, spendValue);
      top.append(info, spendBlock);

      const metrics = document.createElement("div");
      metrics.className = "campaign-metrics";
      metrics.textContent = `${this.text.clicksLabel}: ${campaign.clicks} | ${this.text.impressionsLabel}: ${campaign.impressions}`;

      row.append(top, metrics);
      this.campaignsElement.append(row);
    }
  }

  private statusLabel(status: string): string {
    if (status === "ENABLED") {
      return this.text.statusEnabled;
    }
    if (status === "PAUSED") {
      return this.text.statusPaused;
    }
    return this.text.statusDefault;
  }

  private statusClass(status: string): string {
    if (status === "ENABLED") {
      return "status-enabled";
    }
    if (status === "PAUSED") {
      return "status-paused";
    }
    return "status-default";
  }

  private formatCost(costMicros: number): string {
    const normalized = costMicros / 1_000_000;
    return new Intl.NumberFormat(this.locale, {
      style: "currency",
      currency: "TRY",
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(normalized);
  }
}
