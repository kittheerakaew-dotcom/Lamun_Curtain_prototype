import { ArrowDown, ArrowRight, Check, MessageCircle, Ruler, ShieldCheck, Sun, Wrench } from 'lucide-react'
import { Simulator } from '@/components/simulator'
import { Estimator } from '@/components/estimator'
import { Collection } from '@/components/collection'

function Header() {
  return <header className="header"><div className="header-inner"><a href="#top" className="brand" aria-label="ละมุน โฮม หน้าหลัก"><span className="brand-mark">m<span>.</span></span><span className="brand-name">ละมุน <small>CURTAIN STUDIO</small></span></a><nav aria-label="เมนูหลัก"><a href="#simulator">จำลองสีผ้า</a><a href="#collection">คอลเลกชันผ้าม่าน</a><a href="#estimate">คำนวณราคา</a></nav><a className="header-line" href="https://line.me/R/" target="_blank" rel="noreferrer"><MessageCircle size={17}/> พูดคุยทาง LINE <ArrowRight size={15}/></a></div></header>
}

function Hero() {
  return <section className="hero" id="top"><div className="hero-image"/><div className="hero-shade"/><div className="hero-content wrap"><div className="eyebrow light"><span/> เติมความละมุนให้ทุกมุมบ้าน</div><h1>บ้านที่ใช่<br/><em>เริ่มจากม่านที่ชอบ</em></h1><p>เปลี่ยนแสงธรรมดา ให้เป็นบรรยากาศที่อบอุ่น <br className="desktop"/>ด้วยผ้าม่านสั่งตัดที่ออกแบบมาเพื่อบ้านของคุณ</p><div className="hero-actions"><a href="#simulator" className="button button-light">ลองเปลี่ยนสีผ้าม่าน &amp; คำนวณราคา <ArrowRight size={18}/></a><span><Check size={16}/> ฟรีวัดพื้นที่และติดตั้ง</span></div></div><div className="hero-bottom wrap"><span>ออกแบบความสุขในแบบของคุณ</span><a href="#simulator">เลื่อนเพื่อค้นหา <ArrowDown size={15}/></a></div></section>
}

function Footer() {
  return <><section className="trust"><div className="wrap trust-grid"><div><ShieldCheck/><span><strong>รับประกันงานตัดเย็บ 2 ปี</strong><small>ใส่ใจทุกฝีเข็ม เพื่อความสบายใจ</small></span></div><div><Sun/><span><strong>ผ้ากัน UV มาตรฐาน</strong><small>เลือกแสงที่พอดีในทุกวัน</small></span></div><div><Wrench/><span><strong>ช่างติดตั้งมืออาชีพ</strong><small>ดูแลครบตั้งแต่วัดจนติดตั้ง</small></span></div></div></section><footer className="footer"><div className="wrap footer-inner"><div><a href="#top" className="brand footer-brand"><span className="brand-mark">m<span>.</span></span><span className="brand-name">ละมุน <small>CURTAIN STUDIO</small></span></a><p>ผ้าม่านที่ทำให้ทุกวันอยู่บ้านน่ารักขึ้น</p></div><div className="footer-contact"><strong>ให้เราช่วยดูแลบ้านของคุณ</strong><span>สอบถามรายละเอียดผ่าน LINE</span><span>เบอร์โทรและที่ตั้งโชว์รูม: รอติดต่อร้าน</span></div><a href="https://line.me/R/" target="_blank" rel="noreferrer" className="button button-outline"><MessageCircle size={17}/> เปิด LINE <ArrowRight size={16}/></a></div><div className="wrap footer-bottom"><span>© 2026 ละมุน เคอร์เทน สตูดิโอ</span><span>ตั้งใจดูแลทุกพื้นที่ของคุณ</span></div></footer><div className="mobile-bar"><a href="#estimate" className="button button-green"><Ruler size={17}/> คำนวณราคาด่วน</a><a href="https://line.me/R/" target="_blank" rel="noreferrer" className="button button-outline"><MessageCircle size={17}/> แชท LINE สอบถาม</a></div></>
}

export default function Home() { return <><Header/><main><Hero/><Simulator/><Collection/><Estimator/></main><Footer/></> }
