'use client'
import { useState } from 'react'
import IngredientInput from '@/components/IngredientInput'
import WeekCalendar from '@/components/WeekCalendar'
import RecipeDetail from '@/components/RecipeDetail'
import { RecipeDay, WeekPlan } from '@/types'
import { getSessionId } from '@/lib/session'

type Screen = 'input' | 'calendar' | 'detail'

export default function Home() {
  const [screen, setScreen] = useState<Screen>('input')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [plan, setPlan] = useState<WeekPlan | null>(null)
  const [selectedDay, setSelectedDay] = useState<RecipeDay | null>(null)

  async function handleGenerate(ingredients: string[], peopleCount: number) {
    setLoading(true)
    setError(null)
    try {
      // 1. AI でレシピ生成
      const res = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ingredients, peopleCount }),
      })
      const data = await res.json()
      if (!res.ok) throw new Error(data.error || 'レシピ生成に失敗しました')

      const sessionId = getSessionId()
      const newPlan: WeekPlan = { sessionId, ingredients, peopleCount, days: data.days }

      // 2. Supabase に保存
      try {
        const saveRes = await fetch('/api/plans', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(newPlan),
        })
        const saveData = await saveRes.json()
        if (saveRes.ok && saveData.plan) {
          newPlan.id = saveData.plan.id
          newPlan.createdAt = saveData.plan.created_at
        }
      } catch {
        // 保存失敗してもレシピ表示は続ける
        console.warn('Plan save failed')
      }

      setPlan(newPlan)
      setScreen('calendar')
    } catch (e: unknown) {
      setError(e instanceof Error ? e.message : 'エラーが発生しました')
    } finally {
      setLoading(false)
    }
  }

  return (
    <>
      {error && (
        <div className="rounded-2xl bg-red-50 border border-red-200 p-4 mb-4 text-sm text-red-700">
          {error}
        </div>
      )}

      {screen === 'input' && (
        <IngredientInput onSubmit={handleGenerate} loading={loading} />
      )}

      {screen === 'calendar' && plan && (
        <WeekCalendar
          days={plan.days}
          peopleCount={plan.peopleCount}
          planId={plan.id}
          onSelectDay={(day) => { setSelectedDay(day); setScreen('detail') }}
          onBack={() => setScreen('input')}
        />
      )}

      {screen === 'detail' && selectedDay && plan && (
        <RecipeDetail
          day={selectedDay}
          peopleCount={plan.peopleCount}
          onBack={() => setScreen('calendar')}
        />
      )}
    </>
  )
}
