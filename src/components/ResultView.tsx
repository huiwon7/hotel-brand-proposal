"use client";
import { StrategyResult } from "@/types/hotel";

interface Props {
  result: StrategyResult;
  onReset: () => void;
}

function formatKRW(n: number): string {
  if (n >= 100000000) return `${(n / 100000000).toFixed(1)}억원`;
  if (n >= 10000) return `${Math.round(n / 10000).toLocaleString()}만원`;
  return `${n.toLocaleString()}원`;
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
      <h3 className="text-sm font-bold text-gray-500 uppercase tracking-wider mb-4">
        {title}
      </h3>
      {children}
    </div>
  );
}

export default function ResultView({ result, onReset }: Props) {
  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <div className="text-center mb-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">전략 제안서</h2>
        <p className="text-lg text-blue-600 font-semibold">
          {result.brand_definition}
        </p>
      </div>

      {result.warnings.length > 0 && (
        <div className="bg-amber-50 border-2 border-amber-200 rounded-2xl p-5">
          <h3 className="text-sm font-bold text-amber-700 mb-2">경고</h3>
          <ul className="space-y-1">
            {result.warnings.map((w, i) => (
              <li key={i} className="text-sm text-amber-800">
                {w.message}
              </li>
            ))}
          </ul>
        </div>
      )}

      <Section title="핵심 전략">
        <div className="space-y-3">
          <div className="flex justify-between items-center py-2 border-b border-gray-50">
            <span className="text-sm text-gray-500">타겟</span>
            <span className="text-sm font-semibold text-gray-900">
              {result.core_strategy.target}
            </span>
          </div>
          <div className="flex justify-between items-center py-2 border-b border-gray-50">
            <span className="text-sm text-gray-500">포지션</span>
            <span className="text-sm font-semibold text-gray-900">
              {result.core_strategy.position}
            </span>
          </div>
          <div className="flex justify-between items-center py-2 border-b border-gray-50">
            <span className="text-sm text-gray-500">핵심 가치</span>
            <span className="text-sm font-semibold text-gray-900">
              {result.core_strategy.core_value}
            </span>
          </div>
          <div className="flex justify-between items-center py-2">
            <span className="text-sm text-gray-500">운영 방향</span>
            <span className="text-sm font-semibold text-gray-900">
              {result.focus}
            </span>
          </div>
        </div>
      </Section>

      <Section title="채널 전략">
        <p className="text-base font-semibold text-gray-900 mb-3">
          {result.channel_strategy.primary_channel}
        </p>
        <ul className="space-y-2">
          {result.channel_strategy.actions.map((a, i) => (
            <li key={i} className="flex items-center text-sm text-gray-700">
              <span className="w-5 h-5 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center text-xs font-bold mr-3 shrink-0">
                {i + 1}
              </span>
              {a}
            </li>
          ))}
        </ul>
      </Section>

      <Section title="수익 구조">
        <div className="grid grid-cols-3 gap-4 text-center">
          <div className="bg-gray-50 rounded-xl p-4">
            <div className="text-xs text-gray-500 mb-1">객단가</div>
            <div className="text-lg font-bold text-gray-900">
              {formatKRW(result.revenue.avg_price)}
            </div>
          </div>
          <div className="bg-gray-50 rounded-xl p-4">
            <div className="text-xs text-gray-500 mb-1">점유율</div>
            <div className="text-lg font-bold text-gray-900">
              {(result.revenue.occupancy_rate * 100).toFixed(0)}%
            </div>
          </div>
          <div className="bg-blue-50 rounded-xl p-4">
            <div className="text-xs text-gray-500 mb-1">예상 월 매출</div>
            <div className="text-lg font-bold text-blue-700">
              {formatKRW(result.revenue.monthly_revenue)}
            </div>
          </div>
        </div>
      </Section>

      <Section title="실행 액션">
        <div className="space-y-3">
          {result.action_items.map((item, i) => (
            <div
              key={i}
              className="flex items-center p-3 bg-green-50 rounded-xl"
            >
              <span className="w-6 h-6 bg-green-500 text-white rounded-full flex items-center justify-center text-xs font-bold mr-3 shrink-0">
                {i + 1}
              </span>
              <span className="text-sm font-medium text-gray-800">{item}</span>
            </div>
          ))}
        </div>
      </Section>

      <div className="grid grid-cols-2 gap-4">
        <Section title="리스크">
          <ul className="space-y-2">
            {result.risks.map((r, i) => (
              <li key={i} className="text-sm text-red-700 flex items-start">
                <span className="text-red-400 mr-2 mt-0.5 shrink-0">&#9679;</span>
                {r}
              </li>
            ))}
          </ul>
        </Section>

        <Section title="하지 않을 전략">
          <ul className="space-y-2">
            {result.not_to_do.map((n, i) => (
              <li key={i} className="text-sm text-gray-700 flex items-start">
                <span className="text-gray-400 mr-2 mt-0.5 shrink-0">&#10005;</span>
                {n}
              </li>
            ))}
          </ul>
        </Section>
      </div>

      <div className="pt-4 flex gap-3">
        <button
          onClick={onReset}
          className="flex-1 py-3 bg-gray-100 text-gray-700 rounded-xl font-semibold text-sm hover:bg-gray-200 transition-colors"
        >
          다시 입력하기
        </button>
        <button
          onClick={() => window.print()}
          className="flex-1 py-3 bg-blue-600 text-white rounded-xl font-semibold text-sm hover:bg-blue-700 transition-colors"
        >
          제안서 인쇄
        </button>
      </div>
    </div>
  );
}
