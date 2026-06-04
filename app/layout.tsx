import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: '離乳食プランナー | 生後6か月向け7日間献立',
  description: '家にある食材から生後6か月の赤ちゃん向け離乳食レシピを自動生成します',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ja">
      <body className="min-h-screen bg-cream-50">
        <header className="sticky top-0 z-50 bg-cream-50/90 backdrop-blur border-b border-cream-200">
          <div className="max-w-2xl mx-auto px-4 h-14 flex items-center justify-between">
            <a href="/" className="flex items-center gap-2">
              <span className="text-2xl">🥣</span>
              <span className="font-bold text-sage-600 text-lg leading-tight">
                離乳食<br className="hidden sm:block" />プランナー
              </span>
            </a>
            <a href="/history" className="btn-ghost text-sm py-1.5 px-3">
              保存済み
            </a>
          </div>
        </header>
        <main className="max-w-2xl mx-auto px-4 py-6">
          {children}
        </main>
        <footer className="text-center text-xs text-gray-400 py-8">
          ※ 本アプリのレシピはAIが生成したものです。必ず医師・栄養士の指導に従ってください。
        </footer>
      </body>
    </html>
  )
}
