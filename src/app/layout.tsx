import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: '心情干饭签 - 三餐有答案',
  description: '基于心情、预算、忌口的干饭抽签工具',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="zh-CN">
      <body>{children}</body>
    </html>
  )
}
