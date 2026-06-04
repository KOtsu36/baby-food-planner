'use client'
import { RecipeDay } from '@/types'

function scaleIngredient(text: string, n: number): string {
  if (n === 1) return text
  return text.replace(/([\d.]+)\s*(g|ml|cc|大さじ|小さじ|カップ)/g, (_, num, unit) => {
    const scaled = Math.round(parseFloat(num) * n * 10) / 10
    return `${scaled}${unit}`
  })
}

const BAR_COLORS: Record<string, string> = {
  '炭水化物': 'bg-sky-400',
  'たんぱく質': 'bg-sage-500',
  'ビタミン': 'bg-peach-400',
}

interface Props {
  day: RecipeDay
  peopleCount: number
  onBack: () => void
}

export default function RecipeDetail({ day, peopleCount, onBack }: Props) {
  const scaledIngredients = day.ingredients.map((i) => scaleIngredient(i, peopleCount))

  return (
    <div className="animate-fade-in">
      <button onClick={onBack} className="flex items-center gap-1 text-sm text-gray-400 hover:text-sage-600 mb-5 transition-colors">
        ← カレンダーに戻る
      </button>

      {/* Header card */}
      <div className="card mb-4">
        <div className="flex flex-wrap gap-2 mb-3">
          <span className="badge badge-gray">DAY {day.day} / {day.dayName}</span>
          <span className={`badge ${day.babyOK ? 'badge-green' : 'badge-yellow'}`}>
            {day.babyOK ? '✓ 0歳6か月OK' : '要確認'}
          </span>
          <span className="badge badge-blue">👶 {peopleCount}人分</span>
        </div>
        <h2 className="text-2xl font-bold text-gray-800 mb-1">{day.mealName}</h2>
        <p className="text-sm text-gray-500">{day.summary}</p>
      </div>

      {/* アレルゲン */}
      {day.allergens.length > 0 ? (
        <div className="rounded-2xl bg-yellow-50 border border-yellow-200 p-4 mb-4 flex gap-3">
          <span className="text-xl flex-shrink-0">⚠️</span>
          <div>
            <p className="text-sm font-medium text-yellow-800 mb-0.5">アレルゲン注意</p>
            <p className="text-sm text-yellow-700">{day.allergens.join('、')}</p>
          </div>
        </div>
      ) : (
        <div className="rounded-2xl bg-green-50 border border-green-200 p-4 mb-4 flex gap-3">
          <span className="text-xl flex-shrink-0">✅</span>
          <p className="text-sm text-green-800">主要アレルゲンは含まれていません</p>
        </div>
      )}

      {/* 安全ポイント */}
      <div className="rounded-2xl bg-sky-50 border border-sky-200 p-4 mb-4 flex gap-3">
        <span className="text-xl flex-shrink-0">🍼</span>
        <p className="text-sm text-sky-800 leading-relaxed">{day.safetyNote}</p>
      </div>

      {/* 食材 */}
      <div className="card mb-4">
        <p className="section-label">食材（{peopleCount}人分）</p>
        <ul className="space-y-2">
          {scaledIngredients.map((ing, i) => (
            <li key={i} className="flex items-start gap-2 text-sm">
              <span className="w-1.5 h-1.5 rounded-full bg-sage-400 mt-2 flex-shrink-0" />
              {ing}
            </li>
          ))}
        </ul>
      </div>

      {/* 調理手順 */}
      <div className="card mb-4">
        <p className="section-label">調理手順</p>
        <ol className="space-y-4">
          {day.steps.map((step, i) => (
            <li key={i} className="flex gap-3">
              <span className="w-6 h-6 rounded-full bg-sage-100 text-sage-600 text-xs font-bold
                               flex items-center justify-center flex-shrink-0 mt-0.5">
                {i + 1}
              </span>
              <p className="text-sm leading-relaxed text-gray-700">{step}</p>
            </li>
          ))}
        </ol>
      </div>

      {/* 栄養バランス */}
      <div className="card">
        <p className="section-label">栄養バランス（目標充足率）</p>
        <div className="space-y-3">
          {Object.entries(day.nutrition).map(([k, v]) => (
            <div key={k} className="flex items-center gap-3">
              <span className="text-sm text-gray-500 w-20 flex-shrink-0">{k}</span>
              <div className="flex-1 h-3 bg-cream-100 rounded-full overflow-hidden">
                <div
                  className={`h-full rounded-full transition-all duration-700 ${BAR_COLORS[k] || 'bg-gray-300'}`}
                  style={{ width: `${Math.min(100, v)}%` }}
                />
              </div>
              <span className="text-sm text-gray-400 w-8 text-right">{v}%</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
