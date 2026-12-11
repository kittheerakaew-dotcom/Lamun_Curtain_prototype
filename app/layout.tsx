import type { Metadata, Viewport } from 'next'
import { Cormorant_Garamond, Prompt } from 'next/font/google'
import './globals.css'
import './studio.css'

const prompt = Prompt({
  subsets: ['thai', 'latin'],
  weight: ['300', '400', '500', '600'],
  variable: '--font-prompt',
  display: 'swap',
})

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-serif',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Atrium | ผ้าม่านสั่งตัดระดับอาเทอลิเยร์ เพื่อบ้านที่คุณรัก',
  description:
    'Atrium Curtain Atelier — ผ้าม่านสั่งตัดคัดสรรผืนผ้าอย่างประณีต ดูแลครบตั้งแต่วัดพื้นที่จนถึงติดตั้ง พร้อมประเมินราคาเบื้องต้น',
}

export const viewport: Viewport = { themeColor: '#f8f6f2' }

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="th" className={`${prompt.variable} ${cormorant.variable}`}>
      <body>{children}</body>
    </html>
  )
}
