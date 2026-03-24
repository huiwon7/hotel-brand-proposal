"use client";
import { HotelInput, Channel } from "@/types/hotel";
import { CHANNELS } from "@/constants/options";

interface Props {
  data: HotelInput;
  onChange: (data: Partial<HotelInput>) => void;
}

export default function Step4Channel({ data, onChange }: Props) {
  const toggleChannel = (value: Channel) => {
    const current = data.channels;
    if (current.includes(value)) {
      onChange({ channels: current.filter((c) => c !== value) });
    } else if (current.length < 2) {
      onChange({ channels: [...current, value] });
    }
  };

  return (
    <div>
      <label className="block text-sm font-semibold text-gray-700 mb-1">
        예약 채널
      </label>
      <p className="text-xs text-gray-400 mb-3">최대 2개 선택</p>
      <div className="space-y-3">
        {CHANNELS.map((opt) => (
          <button
            key={opt.value}
            type="button"
            onClick={() => toggleChannel(opt.value)}
            className={`w-full p-4 rounded-xl border-2 text-left text-sm font-medium transition-all ${
              data.channels.includes(opt.value)
                ? "border-blue-600 bg-blue-50 text-blue-700"
                : "border-gray-200 hover:border-gray-300 text-gray-600"
            }`}
          >
            {opt.label}
          </button>
        ))}
      </div>
    </div>
  );
}
