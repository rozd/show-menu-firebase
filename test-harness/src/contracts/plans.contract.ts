export interface LocalizedString {
  en?: string;
  uk?: string;
  [lang: string]: string | undefined;
}

export interface PriceContract {
  amount: number;
  currencyName: string;
  currencySymbol: string;
  currencyBase: number;
  currencyDigits: number;
}

export interface PlanPriceContract {
  price: PriceContract;
  duration: "monthly" | "yearly";
}

export interface PlanFeatureContract {
  featureId: string;
  quota: {
    unit: "duration" | "count" | "level";
    limit: number;
  };
}

export interface CreateFeaturePayload {
  name: LocalizedString;
  description: LocalizedString;
  category: string;
}

export interface CreatePlanPayload {
  SKU: string;
  name: LocalizedString;
  description: LocalizedString;
  isActive: boolean;
  prices: PlanPriceContract[];
  features: PlanFeatureContract[];
}

export interface PlanResponse {
  id: string;
  SKU: string;
  name: LocalizedString;
  description: LocalizedString;
  isActive: boolean;
  prices?: PlanPriceContract[];
  features?: PlanFeatureContract[];
}

export interface FeatureResponse {
  id: string;
  name: LocalizedString;
  description: LocalizedString;
  category: string;
}
