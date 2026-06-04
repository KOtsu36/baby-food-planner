import OpenAI from 'openai'
import { NextRequest, NextResponse } from 'next/server'

const client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY })

export async function POST(req: NextRequest) {
  try {
    const { ingredients, peopleCount } = await req.json()

    if (!ingredients || !Array.isArray(ingredients) || ingredients.length < 1) {
      return NextResponse.json({ error: '食材が指定されていません' }, { status: 400 })
    }

    const ingList = ingredients.join('、')

    const prompt = `あなたは離乳食の専門家です。以下の食材を使い、生後6か月（離乳食初期）の赤ちゃん向けに7日間の献立を作成してください。

使用可能な食材：${ingList}

以下のJSONのみを返してください（マークダウン・説明文不要）：
{"days":[{"day":1,"dayName":"1日目","mealName":"料理名","summary":"食材2〜3つの説明","ingredients":["食材1 適量"],"steps":["手順1","手順2","手順3"],"allergens":[],"safetyNote":"0歳6か月向けの安全ポイント","nutrition":{"炭水化物":70,"たんぱく質":20,"ビタミン":60},"babyOK":true}]}

条件：
- 必ず7日分すべて生成する
- 5〜6倍がゆベース（初日は10倍がゆから）、すりつぶし・裏ごし基本、1日1食
- 栄養値は0〜100のスコア（1人分の目標量に対する充足率）
- 食材の分量は1人分で記載する
- 新しい食材を導入する際は少量から始める旨をsafetyNoteに記載する`

    const message = await client.chat.completions.create({
      model: 'gpt-4o',
      max_tokens: 4000,
      messages: [{ role: 'user', content: prompt }],
      response_format: { type: 'json_object' },
    })

    const text = message.choices[0].message.content || ''
    const parsed = JSON.parse(text)

    return NextResponse.json({ days: parsed.days, peopleCount })
  } catch (e) {
    console.error(e)
    return NextResponse.json({ error: 'レシピの生成に失敗しました' }, { status: 500 })
  }
}
