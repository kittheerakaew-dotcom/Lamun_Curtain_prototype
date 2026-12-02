import type { Metadata, Viewport } from 'next'
import './globals.css'
import './studio.css'
import './simulator.css'
import './curtain-photo.css'

export const metadata: Metadata = {
  title: 'ละมุน | ผ้าม่านสั่งตัดเพื่อบ้านที่คุณรัก',
  description: 'เปลี่ยนบรรยากาศบ้านด้วยผ้าม่านสั่งตัด ลองจำลองสีผ้า เลือกแพ็กเกจ และประเมินราคาเบื้องต้น',
}
export const viewport: Viewport = { themeColor: '#faf8f5' }
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="th"><body>{children}</body></html>
}
