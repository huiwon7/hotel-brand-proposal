"use client";
import { HotelInput } from "@/types/hotel";
import { HOTEL_TYPES, LOCATION_TYPES } from "@/constants/options";

interface Props {
  data: HotelInput;
  onChange: (data: Partial<HotelInput>) => void;
}

export default function Step1Basic({ data, onChange }: Props) {
  return (
    <div className="space-y-8">
      <div>
        <label className="block text-sm font-semibold text-gray-700 mb-3">
          호텔 유형
        </label>
        <div className="grid grid-cols-2 gap-3">
          {HOTEL_TYPES.map((opt) => (
            <button
              key={opt.value}
              type="button"
              onClick={() => onChange({ hotel_type: opt.value })}
              className={`p-4 rounded-xl border-2 text-sm font-medium transition-all ${
                data.hotel_type === opt.value
                  ? "border-blue-600 bg-blue-50 text-blue-700"
                  : "border-gray-200 hover:border-gray-300 text-gray-600"
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>

      <div>
        <label className="block text-sm font-semibold text-gray-700 mb-3">
          위치 유형
        </label>
        <div className="grid grid-cols-3 gap-3">
          {LOCATION_TYPES.map((opt) => (
            <button
              key={opt.value}
              type="button"
              onClick={() => onChange({ location_type: opt.value })}
              className={`p-4 rounded-xl border-2 text-sm font-medium transition-all ${
                data.location_type === opt.value
                  ? "border-blue-600 bg-blue-50 text-blue-700"
                  : "border-gray-200 hover:border-gray-300 text-gray-600"
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
