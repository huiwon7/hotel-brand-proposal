"use client";
import { useState } from "react";
import { HotelInput } from "@/types/hotel";
import { StrategyResult } from "@/types/hotel";
import { generateStrategy } from "@/lib/engine";
import { STEP_TITLES } from "@/constants/options";
import Step1Basic from "@/components/steps/Step1Basic";
import Step2Customer from "@/components/steps/Step2Customer";
import Step3Price from "@/components/steps/Step3Price";
import Step4Channel from "@/components/steps/Step4Channel";
import Step5Constraints from "@/components/steps/Step5Constraints";
import ResultView from "@/components/ResultView";

const INITIAL_DATA: HotelInput = {
  hotel_type: "boutique",
  location_type: "tourist",
  target: [],
  purpose: "leisure",
  price_strategy: "mid",
  avg_price: 0,
  room_count: 0,
  channels: [],
  budget: 0,
  constraints: "",
};

export default function Home() {
  const [step, setStep] = useState(0);
  const [data, setData] = useState<HotelInput>(INITIAL_DATA);
  const [result, setResult] = useState<StrategyResult | null>(null);

  const update = (partial: Partial<HotelInput>) => {
    setData((prev) => ({ ...prev, ...partial }));
  };

  const canProceed = (): boolean => {
    switch (step) {
      case 0:
        return !!data.hotel_type && !!data.location_type;
      case 1:
        return data.target.length > 0 && !!data.purpose;
      case 2:
        return !!data.price_strategy && data.avg_price > 0 && data.room_count > 0;
      case 3:
        return data.channels.length > 0;
      case 4:
        return data.budget > 0;
      default:
        return false;
    }
  };

  const handleNext = () => {
    if (step < 4) {
      setStep(step + 1);
    } else {
      const strategyResult = generateStrategy(data);
      setResult(strategyResult);
    }
  };

  const handleBack = () => {
    if (step > 0) setStep(step - 1);
  };

  const handleReset = () => {
    setData(INITIAL_DATA);
    setStep(0);
    setResult(null);
  };

  if (result) {
    return (
      <main className="min-h-screen py-10 px-4">
        <ResultView result={result} onReset={handleReset} />
      </main>
    );
  }

  const steps = [
    <Step1Basic key={0} data={data} onChange={update} />,
    <Step2Customer key={1} data={data} onChange={update} />,
    <Step3Price key={2} data={data} onChange={update} />,
    <Step4Channel key={3} data={data} onChange={update} />,
    <Step5Constraints key={4} data={data} onChange={update} />,
  ];

  return (
    <main className="min-h-screen flex items-center justify-center py-10 px-4">
      <div className="w-full max-w-lg">
        <div className="text-center mb-8">
          <h1 className="text-2xl font-bold text-gray-900">
            호텔 브랜드 제안서
          </h1>
          <p className="text-sm text-gray-500 mt-1">
            입력 정보를 기반으로 전략 제안서를 생성합니다
          </p>
        </div>

        {/* Progress */}
        <div className="flex items-center justify-center gap-2 mb-8">
          {STEP_TITLES.map((_, i) => (
            <div key={i} className="flex items-center">
              <div
                className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition-all ${
                  i === step
                    ? "bg-blue-600 text-white"
                    : i < step
                    ? "bg-blue-100 text-blue-600"
                    : "bg-gray-100 text-gray-400"
                }`}
              >
                {i + 1}
              </div>
              {i < 4 && (
                <div
                  className={`w-8 h-0.5 ${
                    i < step ? "bg-blue-300" : "bg-gray-200"
                  }`}
                />
              )}
            </div>
          ))}
        </div>

        {/* Step title */}
        <div className="mb-6">
          <span className="text-xs text-blue-600 font-semibold">
            STEP {step + 1}
          </span>
          <h2 className="text-lg font-bold text-gray-900">
            {STEP_TITLES[step]}
          </h2>
        </div>

        {/* Step content */}
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 mb-6">
          {steps[step]}
        </div>

        {/* Navigation */}
        <div className="flex gap-3">
          {step > 0 && (
            <button
              onClick={handleBack}
              className="flex-1 py-3 bg-gray-100 text-gray-700 rounded-xl font-semibold text-sm hover:bg-gray-200 transition-colors"
            >
              이전
            </button>
          )}
          <button
            onClick={handleNext}
            disabled={!canProceed()}
            className={`flex-1 py-3 rounded-xl font-semibold text-sm transition-colors ${
              canProceed()
                ? "bg-blue-600 text-white hover:bg-blue-700"
                : "bg-gray-200 text-gray-400 cursor-not-allowed"
            }`}
          >
            {step === 4 ? "제안서 생성" : "다음"}
          </button>
        </div>
      </div>
    </main>
  );
}
