"use client";
import { HotelInput } from "@/types/hotel";
import { PRICE_STRATEGIES } from "@/constants/options";

interface Props {
  data: HotelInput;
  onChange: (data: Partial<HotelInput>) => void;
}

export default function Step3Price({ data, onChange }: Props) {
  return (
    <div className="space-y-8">
      <div>
        <label className="block text-sm font-semibold text-gray-700 mb-3">
          가격 전략
        </label>
        <div className="grid grid-cols-3 gap-3">
          {PRICE_STRATEGIES.map((opt) => (
            <button
              key={opt.value}
              type="button"
              onClick={() => onChange({ price_strategy: opt.value })}
              className={`p-4 rounded-xl border-2 text-sm font-medium transition-all ${
                data.price_strategy === opt.value
                  ? "border-blue-600 bg-blue-50 text-blue-700"
                  : "border-gray-200 hover:border-gray-300 text-gray-600"
              }`}
            >
              <div>{opt.label}</div>
              <div className="text-xs mt-1 text-gray-400">{opt.desc}</div>
            </button>
          ))}
        </div>
      </div>

      <div>
        <label className="block text-sm font-semibold text-gray-700 mb-2">
          평균 객단가 (원)
        </label>
        <input
          type="number"
          value={data.avg_price || ""}
          onChange={(e) => onChange({ avg_price: Number(e.target.value) })}
          placeholder="예: 120000"
          className="w-full p-3 border-2 border-gray-200 rounded-xl text-sm focus:border-blue-500 focus:outline-none"
        />
      </div>

      <div>
        <label className="block text-sm font-semibold text-gray-700 mb-2">
          객실 수
        </label>
        <input
          type="number"
          value={data.room_count || ""}
          onChange={(e) => onChange({ room_count: Number(e.target.value) })}
          placeholder="예: 20"
          className="w-full p-3 border-2 border-gray-200 rounded-xl text-sm focus:border-blue-500 focus:outline-none"
        />
      </div>
    </div>
  );
}
