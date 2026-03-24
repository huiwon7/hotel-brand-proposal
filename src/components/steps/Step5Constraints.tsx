"use client";
import { HotelInput } from "@/types/hotel";

interface Props {
  data: HotelInput;
  onChange: (data: Partial<HotelInput>) => void;
}

export default function Step5Constraints({ data, onChange }: Props) {
  return (
    <div className="space-y-8">
      <div>
        <label className="block text-sm font-semibold text-gray-700 mb-2">
          마케팅 예산 (원)
        </label>
        <input
          type="number"
          value={data.budget || ""}
          onChange={(e) => onChange({ budget: Number(e.target.value) })}
          placeholder="예: 50000000"
          className="w-full p-3 border-2 border-gray-200 rounded-xl text-sm focus:border-blue-500 focus:outline-none"
        />
        <p className="text-xs text-gray-400 mt-1">
          월 마케팅 예산을 입력하세요
        </p>
      </div>

      <div>
        <label className="block text-sm font-semibold text-gray-700 mb-2">
          하지 않을 것 (제약 사항)
        </label>
        <textarea
          value={data.constraints}
          onChange={(e) => onChange({ constraints: e.target.value })}
          placeholder="예: 저가 할인 경쟁, 대형 단체 유치 배제"
          rows={3}
          className="w-full p-3 border-2 border-gray-200 rounded-xl text-sm focus:border-blue-500 focus:outline-none resize-none"
        />
      </div>
    </div>
  );
}
