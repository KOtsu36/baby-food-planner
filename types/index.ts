export interface RecipeDay {
  day: number
  dayName: string
  mealName: string
  summary: string
  ingredients: string[]
  steps: string[]
  allergens: string[]
  safetyNote: string
  nutrition: { 炭水化物: number; たんぱく質: number; ビタミン: number }
  babyOK: boolean
}

export interface WeekPlan {
  id?: string
  sessionId: string
  ingredients: string[]
  peopleCount: number
  days: RecipeDay[]
  createdAt?: string
}
