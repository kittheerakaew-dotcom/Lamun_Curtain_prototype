import { ArrowRight } from 'lucide-react'
import { curtains } from '@/lib/curtains'

export function Collection() {
  return <section id="collection" className="collection section"><div className="wrap"><div className="collection-heading section-heading"><div><div className="eyebrow"><span/> คอลเลกชันผ้าม่าน</div><h2>ผืนผ้าที่ใช่ ในแบบของคุณ</h2><p>คัดสรรเนื้อผ้าและดีไซน์ เพื่อทุกความรู้สึกของการอยู่บ้าน</p></div><span className="collection-count">01 — 04</span></div><div className="collection-grid">{curtains.map((item, i) => <a href={`/curtains/${item.slug}`} className="collection-card" key={item.slug}><div className="collection-image"><img src={item.image} alt={`เนื้อผ้า ${item.thai} รุ่น ${item.name}`}/><span className="collection-number">0{i+1}</span><span className="collection-arrow"><ArrowRight size={19}/></span></div><div className="collection-info"><div><h3>{item.name}</h3><p>{item.thai}</p></div><span>เริ่มต้น ฿{item.price.toLocaleString('th-TH')} / ตร.ม.</span></div></a>)}</div><p className="collection-note">ภาพ ราคา และข้อมูลคุณสมบัติเป็นตัวอย่างเพื่อประกอบการออกแบบ กรุณาสอบถามรายละเอียดจริงกับร้าน</p></div></section>
}
