'use client'
import { RecipeDay } from '@/types'

const BAR_COLORS = {
  '炭水化物': 'bg-sky-400',
  'たんぱく質': 'bg-sage-500',
  'ビタミン': 'bg-peach-400',
} as const

interface Props {
  days: RecipeDay[]
  peopleCount: number
  planId?: string
  onSelectDay: (day: RecipeDay) => void
  onBack: () => void
}

export default function WeekCalendar({ days, peopleCount, planId, onSelectDay, onBack }: Props) {
  return (
    <div className="animate-fade-in">
      <button onClick={onBack} className="flex items-center gap-1 text-sm text-gray-400 hover:text-sage-600 mb-5 transition-colors">
        ← 食材を変更する
      </button>

      <div className="flex items-center justify-between mb-5">
        <div>
          <h2 className="text-xl font-bold text-sage-600">7日間の献立</h2>
          <p className="text-xs text-gray-400 mt-0.5">{peopleCount}人分 · 離乳食初期（生後6か月）</p>
        </div>
        {planId && (
          <span className="badge badge-green">
            💾 保存済み
          </span>
        )}
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 mb-4">
        {days.map((day, i) => (
          <button
            key={i}
            onClick={() => onSelectDay(day)}
            className="card text-left hover:border-sage-400 hover:shadow-md active:scale-95
                       transition-all duration-200 animate-slide-up"
            style={{ animationDelay: `${i * 40}ms` }}
          >
            <p className="text-xs text-gray-400 mb-1">DAY {day.day}</p>
            <p className="text-sm font-bold text-gray-800 leading-tight mb-3 line-clamp-2">{day.mealName}</p>
            <div className="space-y-1">
              {Object.entries(day.nutrition).map(([k, v]) => (
                <div key={k} className="flex items-center gap-1.5">
                  <span className="text-[9px] text-gray-400 w-4 flex-shrink-0">
                    {k === '炭水化物' ? '炭' : k === 'たんぱく質' ? 'た' : 'ビ'}
                  </span>
                  <div className="flex-1 h-1.5 bg-cream-100 rounded-full overflow-hidden">
                    <div
                      className={`h-full rounded-full ${BAR_COLORS[k as keyof typeof BAR_COLORS] || 'bg-gray-300'}`}
                      style={{ width: `${Math.min(100, v)}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
            {day.allergens.length > 0 && (
              <p className="text-[10px] text-yellow-600 mt-2">⚠ アレルゲンあり</p>
            )}
          </button>
        ))}
      </div>

      <div className="flex gap-4 text-xs text-gray-400 justify-center mt-2">
        <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-sky-400 inline-block" />炭水化物</span>
        <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-sage-500 inline-block" />たんぱく質</span>
        <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-peach-400 inline-block" />ビタミン</span>
      </div>
    </div>
  )
}
