export type HotelType = "boutique" | "business" | "resort" | "residence";
export type LocationType = "tourist" | "urban" | "commercial";
export type TargetCustomer = "tourist" | "couple" | "business" | "family" | "solo";
export type PurposeType = "leisure" | "business_trip" | "staycation" | "long_stay";
export type PriceStrategy = "premium" | "mid" | "budget";
export type Channel = "OTA" | "direct" | "search" | "sns" | "corporate";

export interface HotelInput {
  // Step 1: 기본 정보
  hotel_type: HotelType;
  location_type: LocationType;
  // Step 2: 고객
  target: TargetCustomer[];
  purpose: PurposeType;
  // Step 3: 가격 & 상품
  price_strategy: PriceStrategy;
  avg_price: number;
  room_count: number;
  // Step 4: 채널
  channels: Channel[];
  // Step 5: 제약
  budget: number;
  constraints: string;
}

export interface ValidationWarning {
  field: string;
  message: string;
}

export interface StrategyResult {
  positioning: string;
  brand_definition: string;
  core_strategy: {
    target: string;
    position: string;
    core_value: string;
  };
  channel_strategy: {
    primary_channel: string;
    actions: string[];
  };
  revenue: {
    avg_price: number;
    occupancy_rate: number;
    monthly_revenue: number;
  };
  action_items: string[];
  risks: string[];
  not_to_do: string[];
  warnings: ValidationWarning[];
  focus: string;
}
