'use client'
import { useEffect, useState } from 'react'
import { WeekPlan } from '@/types'
import { getSessionId } from '@/lib/session'
import Link from 'next/link'

export default function HistoryPage() {
  const [plans, setPlans] = useState<WeekPlan[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const sessionId = getSessionId()
    fetch(`/api/plans?sessionId=${sessionId}`)
      .then((r) => r.json())
      .then((d) => { setPlans(d.plans || []); setLoading(false) })
      .catch(() => setLoading(false))
  }, [])

  async function deletePlan(id: string) {
    await fetch(`/api/plans?id=${id}`, { method: 'DELETE' })
    setPlans((prev) => prev.filter((p) => p.id !== id))
  }

  if (loading) {
    return (
      <div className="flex justify-center py-16">
        <span className="w-8 h-8 border-2 border-cream-200 border-t-sage-400 rounded-full animate-spin" />
      </div>
    )
  }

  return (
    <div className="animate-fade-in">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-xl font-bold text-sage-600">保存済みの献立</h1>
        <Link href="/" className="btn-ghost text-sm py-1.5 px-3">＋ 新しく作る</Link>
      </div>

      {plans.length === 0 ? (
        <div className="text-center py-16 text-gray-400">
          <p className="text-4xl mb-4">📋</p>
          <p className="text-sm">まだ献立が保存されていません</p>
          <Link href="/" className="btn-primary inline-block mt-4 text-sm py-2.5 px-6">献立を作成する</Link>
        </div>
      ) : (
        <div className="space-y-3">
          {plans.map((plan) => (
            <div key={plan.id} className="card">
              <div className="flex items-start justify-between gap-3">
                <div className="flex-1 min-w-0">
                  <div className="flex flex-wrap gap-1.5 mb-2">
                    {plan.ingredients.slice(0, 5).map((ing) => (
                      <span key={ing} className="badge badge-green">{ing}</span>
                    ))}
                    {plan.ingredients.length > 5 && (
                      <span className="badge badge-gray">+{plan.ingredients.length - 5}</span>
                    )}
                  </div>
                  <p className="text-xs text-gray-400">
                    {plan.peopleCount}人分 ·{' '}
                    {plan.createdAt ? new Date(plan.createdAt).toLocaleDateString('ja-JP') : ''}
                  </p>
                  <div className="mt-2 grid grid-cols-4 gap-1">
                    {plan.days?.slice(0, 4).map((d) => (
                      <p key={d.day} className="text-xs text-gray-500 truncate">
                        <span className="text-gray-300">D{d.day}</span> {d.mealName}
                      </p>
                    ))}
                  </div>
                </div>
                <button
                  onClick={() => plan.id && deletePlan(plan.id)}
                  className="text-gray-300 hover:text-red-400 transition-colors flex-shrink-0 text-lg"
                  aria-label="削除"
                >🗑</button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
