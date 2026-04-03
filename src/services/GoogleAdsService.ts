import { HttpClient } from "../lib/HttpClient";

const DEFAULT_GOOGLE_ADS_BASE_URL = "https://googleads.googleapis.com/v23";
const CAMPAIGNS_QUERY = `
  SELECT
    campaign.id,
    campaign.name,
    campaign.status,
    metrics.clicks,
    metrics.impressions,
    metrics.cost_micros
  FROM campaign
  WHERE campaign.status != 'REMOVED'
    AND segments.date DURING LAST_30_DAYS
  ORDER BY metrics.cost_micros DESC
  LIMIT 10
`;

export interface GoogleAdsContext {
  accessToken: string;
  developerToken: string;
  managerCustomerId?: string;
}

export type GoogleAdsContextProvider = () => GoogleAdsContext;

export interface GoogleAdsAccount {
  id: string;
  formattedId: string;
  name: string;
  resourceName: string;
  role?: string;
}

export interface GoogleAdsCampaign {
  id: string;
  name: string;
  status: string;
  clicks: number;
  impressions: number;
  costMicros: number;
}

interface ListAccessibleCustomersResponse {
  resourceNames?: string[];
}

interface GoogleAdsSearchResponse {
  results?: GoogleAdsSearchRow[];
}

interface GoogleAdsSearchRow {
  campaign?: {
    id?: number | string;
    name?: string;
    status?: string;
  };
  metrics?: {
    clicks?: number | string;
    impressions?: number | string;
    costMicros?: number | string;
    cost_micros?: number | string;
  };
}

export function normalizeCustomerId(value: string): string {
  return value.replace(/-/g, "").trim();
}

export function formatCustomerId(customerId: string): string {
  const normalized = normalizeCustomerId(customerId);
  if (normalized.length !== 10) {
    return normalized;
  }
  return `${normalized.slice(0, 3)}-${normalized.slice(3, 6)}-${normalized.slice(6)}`;
}

export class GoogleAdsService {
  private readonly httpClient: HttpClient;
  private readonly contextProvider: GoogleAdsContextProvider;
  private readonly baseUrl: string;

  constructor(
    httpClient: HttpClient,
    contextProvider: GoogleAdsContextProvider,
    options: { baseUrl?: string } = {},
  ) {
    this.httpClient = httpClient;
    this.contextProvider = contextProvider;
    this.baseUrl = options.baseUrl ?? DEFAULT_GOOGLE_ADS_BASE_URL;
  }

  public async getAccounts(): Promise<GoogleAdsAccount[]> {
    const context = this.requireContext();
    const response = await this.httpClient.request<ListAccessibleCustomersResponse>(
      `${this.baseUrl}/customers:listAccessibleCustomers`,
      {
        headers: this.buildHeaders(context, false),
      },
    );

    return (response.resourceNames ?? []).map((resourceName) => {
      const id = resourceName.replace("customers/", "");
      return {
        id,
        formattedId: formatCustomerId(id),
        name: "",
        resourceName,
      };
    });
  }

  public async getCampaigns(customerId: string): Promise<GoogleAdsCampaign[]> {
    const normalizedCustomerId = normalizeCustomerId(customerId);
    const context = this.requireContext();
    const response = await this.httpClient.request<GoogleAdsSearchResponse>(
      `${this.baseUrl}/customers/${normalizedCustomerId}/googleAds:search`,
      {
        method: "POST",
        headers: this.buildHeaders(context, true),
        body: {
          query: CAMPAIGNS_QUERY,
        },
      },
    );

    return (response.results ?? []).map((row) => ({
      id: String(row.campaign?.id ?? ""),
      name: row.campaign?.name ?? "",
      status: row.campaign?.status ?? "UNKNOWN",
      clicks: this.toNumber(row.metrics?.clicks),
      impressions: this.toNumber(row.metrics?.impressions),
      costMicros: this.toNumber(row.metrics?.costMicros ?? row.metrics?.cost_micros),
    }));
  }

  private requireContext(): GoogleAdsContext {
    const context = this.contextProvider();
    if (!context.accessToken) {
      throw new Error("Access token is required.");
    }
    if (!context.developerToken) {
      throw new Error("Developer token is required.");
    }
    return context;
  }

  private buildHeaders(context: GoogleAdsContext, includeManagerCustomerId: boolean): Record<string, string> {
    const headers: Record<string, string> = {
      Authorization: `Bearer ${context.accessToken}`,
      "developer-token": context.developerToken,
      "Content-Type": "application/json",
    };

    if (includeManagerCustomerId && context.managerCustomerId) {
      headers["login-customer-id"] = normalizeCustomerId(context.managerCustomerId);
    }

    return headers;
  }

  private toNumber(value: string | number | undefined): number {
    if (typeof value === "number") {
      return Number.isFinite(value) ? value : 0;
    }

    if (typeof value === "string") {
      const parsed = Number(value);
      return Number.isFinite(parsed) ? parsed : 0;
    }

    return 0;
  }
}
