import { formatCustomerId, type GoogleAdsAccount, type GoogleAdsCampaign } from "../services/GoogleAdsService";

export function createMockAccounts(): GoogleAdsAccount[] {
  return [
    {
      id: "3626762295",
      formattedId: formatCustomerId("3626762295"),
      name: "ELONKY, LLC",
      resourceName: "customers/3626762295",
    },
    {
      id: "4285954946",
      formattedId: formatCustomerId("4285954946"),
      name: "Elonky",
      resourceName: "customers/4285954946",
      role: "Manager",
    },
  ];
}

export function createMockCampaigns(): GoogleAdsCampaign[] {
  return [
    {
      id: "1001",
      name: "Brand Search Campaign",
      status: "ENABLED",
      clicks: 421,
      impressions: 12344,
      costMicros: 1_250_400_000,
    },
    {
      id: "1002",
      name: "Performance Max - Sales",
      status: "ENABLED",
      clicks: 203,
      impressions: 8841,
      costMicros: 850_000_000,
    },
    {
      id: "1003",
      name: "Display Remarketing",
      status: "PAUSED",
      clicks: 97,
      impressions: 5422,
      costMicros: 320_150_000,
    },
  ];
}
