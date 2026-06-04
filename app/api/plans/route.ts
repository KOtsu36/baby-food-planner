import { createClient } from '@supabase/supabase-js'
import { NextRequest, NextResponse } from 'next/server'

function getSupabase() {
  return createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  )
}

// GET /api/plans?sessionId=xxx  → セッションの保存済みプラン一覧
export async function GET(req: NextRequest) {
  const sessionId = req.nextUrl.searchParams.get('sessionId')
  if (!sessionId) return NextResponse.json({ error: 'sessionId required' }, { status: 400 })

  const supabase = getSupabase()
  const { data, error } = await supabase
    .from('plans')
    .select('*')
    .eq('session_id', sessionId)
    .order('created_at', { ascending: false })
    .limit(20)

  if (error) return NextResponse.json({ error: error.message }, { status: 500 })
  return NextResponse.json({ plans: data })
}

// POST /api/plans  → 新しいプランを保存
export async function POST(req: NextRequest) {
  const body = await req.json()
  const { sessionId, ingredients, peopleCount, days } = body

  if (!sessionId || !days) return NextResponse.json({ error: 'invalid body' }, { status: 400 })

  const supabase = getSupabase()
  const { data, error } = await supabase
    .from('plans')
    .insert({
      session_id: sessionId,
      ingredients,
      people_count: peopleCount,
      days,
    })
    .select()
    .single()

  if (error) return NextResponse.json({ error: error.message }, { status: 500 })
  return NextResponse.json({ plan: data })
}

// DELETE /api/plans?id=xxx  → プランを削除
export async function DELETE(req: NextRequest) {
  const id = req.nextUrl.searchParams.get('id')
  if (!id) return NextResponse.json({ error: 'id required' }, { status: 400 })

  const supabase = getSupabase()
  const { error } = await supabase.from('plans').delete().eq('id', id)

  if (error) return NextResponse.json({ error: error.message }, { status: 500 })
  return NextResponse.json({ ok: true })
}
