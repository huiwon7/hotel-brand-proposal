import { HotelType, LocationType, TargetCustomer, PurposeType, PriceStrategy, Channel } from "@/types/hotel";

export const HOTEL_TYPES: { value: HotelType; label: string }[] = [
  { value: "boutique", label: "부티크 호텔" },
  { value: "business", label: "비즈니스 호텔" },
  { value: "resort", label: "리조트" },
  { value: "residence", label: "레지던스" },
];

export const LOCATION_TYPES: { value: LocationType; label: string }[] = [
  { value: "tourist", label: "관광지" },
  { value: "urban", label: "도심" },
  { value: "commercial", label: "상권" },
];

export const TARGET_CUSTOMERS: { value: TargetCustomer; label: string }[] = [
  { value: "tourist", label: "관광객" },
  { value: "couple", label: "커플" },
  { value: "business", label: "비즈니스" },
  { value: "family", label: "가족" },
  { value: "solo", label: "1인 여행자" },
];

export const PURPOSE_TYPES: { value: PurposeType; label: string }[] = [
  { value: "leisure", label: "여가/관광" },
  { value: "business_trip", label: "출장" },
  { value: "staycation", label: "스테이케이션" },
  { value: "long_stay", label: "장기 체류" },
];

export const PRICE_STRATEGIES: { value: PriceStrategy; label: string; desc: string }[] = [
  { value: "premium", label: "프리미엄", desc: "15만원 이상" },
  { value: "mid", label: "중가", desc: "8~15만원" },
  { value: "budget", label: "저가", desc: "8만원 이하" },
];

export const CHANNELS: { value: Channel; label: string }[] = [
  { value: "OTA", label: "OTA (야놀자, 여기어때 등)" },
  { value: "direct", label: "자사 예약" },
  { value: "search", label: "검색 광고" },
  { value: "sns", label: "SNS" },
  { value: "corporate", label: "기업 제휴" },
];

export const STEP_TITLES = [
  "기본 정보",
  "고객 설정",
  "가격 & 상품",
  "채널 선택",
  "제약 조건",
];
