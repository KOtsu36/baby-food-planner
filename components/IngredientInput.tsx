'use client'
import { useState } from 'react'

const CATEGORIES: Record<string, string[]> = {
  '穀類・でんぷん': ['米（おかゆ用）', 'うどん', '食パン', 'そうめん', 'じゃがいも', 'さつまいも', 'かぼちゃ'],
  '野菜': ['にんじん', 'ほうれん草', '小松菜', '玉ねぎ', '大根', 'トマト', 'ブロッコリー', '白菜', 'キャベツ'],
  'たんぱく質': ['豆腐', 'しらす', '白身魚', '鶏ひき肉', '卵黄', '納豆', 'きな粉'],
  '果物': ['バナナ', 'りんご', 'いちご', 'みかん', '梨'],
}

interface Props {
  onSubmit: (ingredients: string[], peopleCount: number) => void
  loading: boolean
}

export default function IngredientInput({ onSubmit, loading }: Props) {
  const [tab, setTab] = useState<'free' | 'check'>('free')
  const [freeText, setFreeText] = useState('')
  const [selected, setSelected] = useState<Set<string>>(new Set())
  const [peopleCount, setPeopleCount] = useState(1)

  function addFree() {
    const vals = freeText.split(/[,、，\s]+/).map((s) => s.trim()).filter(Boolean)
    setSelected((prev) => new Set([...prev, ...vals]))
    setFreeText('')
  }

  function toggleItem(item: string) {
    setSelected((prev) => {
      const next = new Set(prev)
      next.has(item) ? next.delete(item) : next.add(item)
      return next
    })
  }

  function removeTag(item: string) {
    setSelected((prev) => { const n = new Set(prev); n.delete(item); return n })
  }

  const canSubmit = selected.size >= 2 && !loading

  return (
    <div className="animate-fade-in">
      {/* Hero */}
      <div className="text-center mb-8">
        <div className="text-5xl mb-3">🥕</div>
        <h1 className="text-2xl font-bold text-sage-600 mb-1">今日の冷蔵庫で<br />7日間献立を作ろう</h1>
        <p className="text-sm text-gray-500">生後6か月（離乳食初期）対応</p>
      </div>

      {/* 人数 */}
      <div className="card mb-4">
        <p className="section-label">赤ちゃんの人数</p>
        <div className="flex items-center gap-4">
          <button
            onClick={() => setPeopleCount((n) => Math.max(1, n - 1))}
            disabled={peopleCount <= 1}
            className="w-9 h-9 rounded-full border border-cream-200 flex items-center justify-center text-xl font-medium
                       hover:bg-cream-100 disabled:opacity-30 transition-colors"
          >−</button>
          <span className="text-2xl font-bold text-sage-600 min-w-[2rem] text-center">{peopleCount}</span>
          <span className="text-sm text-gray-500">人</span>
          <button
            onClick={() => setPeopleCount((n) => Math.min(10, n + 1))}
            disabled={peopleCount >= 10}
            className="w-9 h-9 rounded-full border border-cream-200 flex items-center justify-center text-xl font-medium
                       hover:bg-cream-100 disabled:opacity-30 transition-colors"
          >＋</button>
          {peopleCount > 1 && (
            <span className="text-xs text-sage-500 ml-2">
              分量を{peopleCount}人分にスケールします
            </span>
          )}
        </div>
      </div>

      {/* 食材入力 */}
      <div className="card mb-4">
        <p className="section-label">使える食材</p>

        {/* タブ */}
        <div className="flex bg-cream-100 rounded-xl p-1 mb-4">
          {(['free', 'check'] as const).map((t) => (
            <button
              key={t}
              onClick={() => setTab(t)}
              className={`flex-1 py-2 rounded-lg text-sm font-medium transition-all duration-200
                ${tab === t ? 'bg-white text-sage-600 shadow-sm' : 'text-gray-500'}`}
            >
              {t === 'free' ? '自由入力' : 'チェックリスト'}
            </button>
          ))}
        </div>

        {tab === 'free' ? (
          <div>
            <div className="flex gap-2 mb-2">
              <input
                className="input-base flex-1"
                value={freeText}
                onChange={(e) => setFreeText(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && addFree()}
                placeholder="にんじん、じゃがいも、米…"
              />
              <button onClick={addFree} className="btn-ghost px-4 py-2 text-sm">追加</button>
            </div>
            <p className="text-xs text-gray-400">カンマ・読点区切りで複数入力できます</p>
          </div>
        ) : (
          <div className="space-y-4">
            {Object.entries(CATEGORIES).map(([cat, items]) => (
              <div key={cat}>
                <p className="text-xs font-medium text-gray-400 mb-2">{cat}</p>
                <div className="flex flex-wrap gap-2">
                  {items.map((item) => (
                    <button
                      key={item}
                      onClick={() => toggleItem(item)}
                      className={`text-xs px-3 py-1.5 rounded-full border transition-all duration-150
                        ${selected.has(item)
                          ? 'bg-sage-500 border-sage-500 text-white'
                          : 'border-cream-200 text-gray-600 hover:border-sage-400'
                        }`}
                    >
                      {item}
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* 選択中タグ */}
      {selected.size > 0 && (
        <div className="card mb-6 animate-slide-up">
          <p className="section-label">選択中 ({selected.size}種類)</p>
          <div className="flex flex-wrap gap-2">
            {[...selected].map((item) => (
              <span key={item} className="badge badge-green">
                {item}
                <button onClick={() => removeTag(item)} className="ml-1 hover:opacity-60">×</button>
              </span>
            ))}
          </div>
        </div>
      )}

      {selected.size < 2 && (
        <p className="text-center text-xs text-gray-400 mb-4">食材を2種類以上選んでください</p>
      )}

      <button
        onClick={() => onSubmit([...selected], peopleCount)}
        disabled={!canSubmit}
        className="btn-primary w-full text-base py-4"
      >
        {loading ? (
          <span className="flex items-center justify-center gap-2">
            <span className="w-4 h-4 border-2 border-white/40 border-t-white rounded-full animate-spin" />
            献立を生成中…
          </span>
        ) : (
          '✨ 7日間の献立を生成する'
        )}
      </button>
    </div>
  )
}
