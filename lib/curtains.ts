export const curtains = [
  { slug: 'linen-cloud', name: 'Linen Cloud', thai: 'ม่านลินินโปร่งแสง', price: 1290, image: '/fabric-linen.png', room: '/curtain-room.png', material: 'ผ้าทอลายลินินผสมโพลีเอสเตอร์', blocking: 'ประมาณ 40%', weight: '180 GSM', headings: 'จีบ / ลอน / ตาไก่', care: 'ซักแห้งหรือซักมือด้วยน้ำเย็น', description: 'ผิวสัมผัสธรรมชาติที่ปล่อยให้แสงนุ่ม ๆ ผ่านเข้ามา เติมความโปร่งเบาให้ทุกวัน' },
  { slug: 'velvet-blockout', name: 'Velvet Blockout', thai: 'ม่านทึบแสง 100%', price: 1890, image: '/fabric-velvet.png', room: '/scene-city.png', material: 'ผ้ากำมะหยี่โพลีเอสเตอร์เคลือบทึบแสง', blocking: 'สูงสุด 100% (ขึ้นอยู่กับการติดตั้ง)', weight: '380 GSM', headings: 'จีบ / ลอน / ตาไก่', care: 'แนะนำซักแห้งและหลีกเลี่ยงการรีดโดยตรง', description: 'สัมผัสนุ่มลึก พร้อมความเป็นส่วนตัวสำหรับห้องที่ต้องการการพักผ่อนอย่างเต็มที่' },
  { slug: 'minimal-wave', name: 'Minimal Wave', thai: 'ม่านลอนโค้ง', price: 1590, image: '/fabric-wave.png', room: '/scene-mountain.png', material: 'ผ้าโพลีเอสเตอร์ทอละเอียด', blocking: 'ประมาณ 80%', weight: '260 GSM', headings: 'ลอน / จีบ', care: 'ซักแห้งหรือซักแบบถนอมผ้า', description: 'เส้นสายลอนที่พลิ้วอย่างเป็นระเบียบ สร้างความเรียบง่ายที่ดูอบอุ่น' },
  { slug: 'modern-roller', name: 'Modern Roller', thai: 'ม่านม้วน', price: 1490, image: '/fabric-roller.png', room: '/scene-ocean.png', material: 'ผ้าโพลีเอสเตอร์เคลือบสำหรับม่านม้วน', blocking: 'ประมาณ 95%', weight: '300 GSM', headings: 'ระบบม่านม้วน', care: 'เช็ดด้วยผ้านุ่มหมาด ห้ามซักเครื่อง', description: 'เรียบสะอาด ใช้งานง่าย เหมาะกับมุมโปรดที่ต้องการความคล่องตัว' },
] as const
export type Curtain = (typeof curtains)[number]
export const fabricColors = [
  { name: 'ครีมงาช้าง', color: '#d9c9ad', tint: 'transparent' },
  { name: 'เทาโมเดิร์น', color: '#a5a5a0', tint: 'rgba(88,89,87,.35)' },
  { name: 'เขียวมะกอก', color: '#858c72', tint: 'rgba(80,103,66,.38)' },
  { name: 'น้ำตาลกาแฟ', color: '#9a7c67', tint: 'rgba(113,68,39,.38)' },
  { name: 'ขาวโปร่งแสง', color: '#f5f2e9', tint: 'rgba(255,255,255,.22)' },
] as const
