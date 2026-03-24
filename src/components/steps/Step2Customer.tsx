"use client";
import { HotelInput, TargetCustomer } from "@/types/hotel";
import { TARGET_CUSTOMERS, PURPOSE_TYPES } from "@/constants/options";

interface Props {
  data: HotelInput;
  onChange: (data: Partial<HotelInput>) => void;
}

export default function Step2Customer({ data, onChange }: Props) {
  const toggleTarget = (value: TargetCustomer) => {
    const current = data.target;
    if (current.includes(value)) {
      onChange({ target: current.filter((t) => t !== value) });
    } else if (current.length < 2) {
      onChange({ target: [...current, value] });
    }
  };

  return (
    <div className="space-y-8">
      <div>
        <label className="block text-sm font-semibold text-gray-700 mb-1">
          타겟 고객
        </label>
        <p className="text-xs text-gray-400 mb-3">최대 2개 선택</p>
        <div className="grid grid-cols-3 gap-3">
          {TARGET_CUSTOMERS.map((opt) => (
            <button
              key={opt.value}
              type="button"
              onClick={() => toggleTarget(opt.value)}
              className={`p-4 rounded-xl border-2 text-sm font-medium transition-all ${
                data.target.includes(opt.value)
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
          이용 목적
        </label>
        <div className="grid grid-cols-2 gap-3">
          {PURPOSE_TYPES.map((opt) => (
            <button
              key={opt.value}
              type="button"
              onClick={() => onChange({ purpose: opt.value })}
              className={`p-4 rounded-xl border-2 text-sm font-medium transition-all ${
                data.purpose === opt.value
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
