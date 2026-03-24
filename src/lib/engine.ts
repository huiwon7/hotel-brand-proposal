import { HotelInput, StrategyResult, ValidationWarning } from "@/types/hotel";
import { TARGET_CUSTOMERS } from "@/constants/options";

function getPositioning(input: HotelInput): string {
  if (input.price_strategy === "premium") return "고급 경험 중심 호텔";
  if (input.price_strategy === "mid") return "가성비 중심 호텔";
  return "저가 접근형 숙소";
}

function getCoreValue(input: HotelInput): string {
  if (input.price_strategy === "premium" && input.hotel_type === "boutique")
    return "감성 + 프라이빗 경험";
  if (input.price_strategy === "premium") return "품질 + 서비스 차별화";
  if (input.location_type === "tourist") return "접근성 + 가격 효율";
  if (input.location_type === "urban") return "편의성 + 비즈니스 지원";
  return "입지 + 가격 경쟁력";
}

function getChannelStrategy(input: HotelInput): { primary_channel: string; actions: string[] } {
  if (input.target.includes("tourist")) {
    return {
      primary_channel: "OTA 중심 운영",
      actions: ["OTA 등록 및 최적화", "리뷰 50개 확보", "사진/설명 최적화"],
    };
  }
  if (input.target.includes("business")) {
    return {
      primary_channel: "검색 + 자사 예약 중심",
      actions: ["검색 광고 세팅", "자사 예약 시스템 구축", "기업 제휴 영업"],
    };
  }
  if (input.target.includes("couple")) {
    return {
      primary_channel: "SNS + OTA 병행",
      actions: ["인스타그램 콘텐츠 운영", "OTA 프로모션 등록", "후기 이벤트 진행"],
    };
  }
  return {
    primary_channel: "OTA 중심 운영",
    actions: ["OTA 등록 및 최적화", "리뷰 확보 집중", "가격 테스트 진행"],
  };
}

function getFocus(input: HotelInput): string {
  if (input.budget < 30000000) return "단일 채널 집중";
  return "복수 채널 테스트";
}

function getNotToDo(input: HotelInput): string[] {
  const list: string[] = [];
  if (input.price_strategy === "premium") list.push("저가 할인 경쟁");
  if (input.room_count < 30) list.push("대형 단체 유치");
  if (input.budget < 30000000) list.push("다채널 동시 확장");
  if (input.constraints.trim()) {
    list.push(input.constraints.trim());
  }
  return list;
}

function getRisks(input: HotelInput): string[] {
  const risks: string[] = [];
  if (input.channels.includes("OTA")) risks.push("OTA 수수료 부담 증가");
  if (input.price_strategy === "budget") risks.push("가격 경쟁 심화");
  if (input.room_count < 20) risks.push("객실 부족으로 매출 한계");
  risks.push("리뷰 부족 시 전환율 저하");
  if (input.price_strategy === "premium" && input.location_type !== "tourist")
    risks.push("입지 대비 고가 전략 리스크");
  return risks;
}

function getActionItems(input: HotelInput): string[] {
  const channel = getChannelStrategy(input);
  const items = [...channel.actions];
  if (!items.includes("가격 테스트 진행")) items.push("가격 테스트 진행");
  return items.slice(0, 3);
}

function validate(input: HotelInput): ValidationWarning[] {
  const warnings: ValidationWarning[] = [];

  if (input.price_strategy === "premium" && input.avg_price < 80000) {
    warnings.push({
      field: "avg_price",
      message: "프리미엄 전략 대비 객단가가 낮습니다 (8만원 미만)",
    });
  }
  if (input.price_strategy === "budget" && input.avg_price > 100000) {
    warnings.push({
      field: "avg_price",
      message: "저가 전략 대비 객단가가 높습니다 (10만원 초과)",
    });
  }
  if (input.budget < 20000000 && input.price_strategy === "premium") {
    warnings.push({
      field: "budget",
      message: "예산 대비 프리미엄 전략이 과도합니다",
    });
  }
  if (input.channels.length > 2 && input.budget < 30000000) {
    warnings.push({
      field: "channels",
      message: "예산 대비 채널 수가 많습니다. 집중 운영을 권장합니다",
    });
  }
  if (input.target.length === 0) {
    warnings.push({
      field: "target",
      message: "타겟 고객을 최소 1개 선택해주세요",
    });
  }
  return warnings;
}

function getTargetLabel(input: HotelInput): string {
  return input.target
    .map((t) => TARGET_CUSTOMERS.find((tc) => tc.value === t)?.label ?? t)
    .join(", ");
}

export function generateStrategy(input: HotelInput): StrategyResult {
  const positioning = getPositioning(input);
  const targetLabel = getTargetLabel(input);
  const channelStrategy = getChannelStrategy(input);
  const occupancy = 0.6;
  const monthlyRevenue = input.room_count * occupancy * input.avg_price * 30;

  return {
    positioning,
    brand_definition: `이 호텔은 ${targetLabel}을 위한 ${positioning}이다`,
    core_strategy: {
      target: `${targetLabel} 중심`,
      position: positioning,
      core_value: getCoreValue(input),
    },
    channel_strategy: channelStrategy,
    revenue: {
      avg_price: input.avg_price,
      occupancy_rate: occupancy,
      monthly_revenue: monthlyRevenue,
    },
    action_items: getActionItems(input),
    risks: getRisks(input),
    not_to_do: getNotToDo(input),
    warnings: validate(input),
    focus: getFocus(input),
  };
}
