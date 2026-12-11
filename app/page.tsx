import Image from 'next/image'
import { ArrowDown, ArrowRight, Check, MessageCircle, Ruler, ShieldCheck, Sun, Wrench } from 'lucide-react'
import { Estimator } from '@/components/estimator'
import { Collection } from '@/components/collection'

function Header() {
  return (
    <header className="header">
      <div className="header-inner">
        <a href="#top" className="brand" aria-label="Atrium Curtain Atelier หน้าหลัก">
          <span className="brand-name">
            ATRIUM
            <small>CURTAIN ATELIER</small>
          </span>
        </a>
        <nav aria-label="เมนูหลัก">
          <a href="#atelier">แนวคิดงานผ้า</a>
          <a href="#collection">คอลเลกชัน</a>
          <a href="#estimate">ประเมินราคา</a>
        </nav>
        <a className="header-line" href="https://line.me/R/" target="_blank" rel="noopener noreferrer">
          <MessageCircle size={16} /> พูดคุยทาง LINE <ArrowRight size={14} />
        </a>
      </div>
    </header>
  )
}

function Hero() {
  return (
    <section className="hero" id="top">
      <div className="hero-image">
        <Image
          src="/curtain-room.png"
          alt="ห้องนั่งเล่นตกแต่งด้วยผ้าม่านสั่งตัดโทนสีงาช้างจาก Atrium"
          fill
          priority
          sizes="100vw"
          quality={80}
          className="hero-img"
        />
      </div>
      <div className="hero-shade" />
      <div className="hero-content wrap">
        <div className="eyebrow light">
          <span /> ATRIUM — BESPOKE DRAPERY
        </div>
        <h1>
          บ้านที่ใช่
          <br />
          <em>เริ่มจากม่านที่ชอบ</em>
        </h1>
        <p>
          เปลี่ยนแสงธรรมชาติ ให้เป็นบรรยากาศที่สงบและอบอุ่น <br className="desktop" />
          ด้วยผ้าม่านสั่งตัดที่คัดสรรผืนผ้าและตัดเย็บอย่างประณีตเพื่อบ้านของคุณ
        </p>
        <div className="hero-actions">
          <a href="#collection" className="button button-light">
            สำรวจคอลเลกชัน <ArrowRight size={17} />
          </a>
          <a href="#estimate" className="hero-secondary">
            ประเมินราคาเบื้องต้น
          </a>
        </div>
        <div className="hero-note">
          <Check size={15} /> บริการวัดพื้นที่และให้คำปรึกษาถึงบ้านโดยไม่มีค่าใช้จ่าย
        </div>
      </div>
      <div className="hero-bottom wrap">
        <span className="serif-caption">CRAFTED FOR QUIET LIVING</span>
        <a href="#atelier">
          เลื่อนเพื่อสำรวจ <ArrowDown size={14} />
        </a>
      </div>
    </section>
  )
}

function AtelierStrip() {
  const pillars = [
    {
      num: '01',
      en: 'CURATED TEXTILES',
      title: 'ผืนผ้าคัดสรรพิเศษ',
      desc: 'เลือกเนื้อผ้าที่ให้สัมผัสนุ่มลึก ทิ้งตัวสวย และกรองแสงได้อย่างพอดีกับทุกช่วงเวลาของวัน',
    },
    {
      num: '02',
      en: 'TAILORED PRECISION',
      title: 'ตัดเย็บเฉพาะพื้นที่',
      desc: 'วัดขนาดและคำนวณจีบลอนอย่างแม่นยำรายบาน เพื่อให้ผ้าม่านรับกับสถาปัตยกรรมของบ้านคุณ',
    },
    {
      num: '03',
      en: 'WHITE-GLOVE SERVICE',
      title: 'ดูแลครบจนติดตั้งเสร็จ',
      desc: 'ทีมช่างผู้เชี่ยวชาญดูแลทุกขั้นตอน ตั้งแต่วัดหน้างาน แนะนำโทนสี จนถึงการติดตั้งและเก็บงานเรียบร้อย',
    },
  ]

  return (
    <section id="atelier" className="atelier">
      <div className="wrap">
        <div className="atelier-grid">
          {pillars.map(item => (
            <div className="atelier-item" key={item.num}>
              <div className="atelier-meta">
                <span>{item.num}</span>
                <small>{item.en}</small>
              </div>
              <h3>{item.title}</h3>
              <p>{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <>
      <section className="trust">
        <div className="wrap trust-grid">
          <div>
            <ShieldCheck />
            <span>
              <strong>รับประกันงานตัดเย็บ 2 ปี</strong>
              <small>ใส่ใจทุกฝีเข็ม เพื่อความสบายใจในระยะยาว</small>
            </span>
          </div>
          <div>
            <Sun />
            <span>
              <strong>ผ้ากัน UV มาตรฐาน</strong>
              <small>ถนอมเฟอร์นิเจอร์และเลือกแสงที่พอดีในทุกวัน</small>
            </span>
          </div>
          <div>
            <Wrench />
            <span>
              <strong>ช่างติดตั้งมืออาชีพ</strong>
              <small>ดูแลครบตั้งแต่วัดพื้นที่จนติดตั้งเสร็จสมบูรณ์</small>
            </span>
          </div>
        </div>
      </section>
      <footer className="footer">
        <div className="wrap footer-inner">
          <div>
            <a href="#top" className="brand footer-brand" aria-label="Atrium Curtain Atelier">
              <span className="brand-name">
                ATRIUM
                <small>CURTAIN ATELIER</small>
              </span>
            </a>
            <p>ผ้าม่านสั่งตัดที่เติมความสงบและละเมียดละไมให้ทุกพื้นที่ของบ้าน</p>
          </div>
          <div className="footer-contact">
            <strong>ให้เราช่วยดูแลบ้านของคุณ</strong>
            <span>สอบถามและนัดวัดพื้นที่ผ่าน LINE</span>
            <span>เบอร์โทรและที่ตั้งโชว์รูม: รอติดต่อร้าน</span>
          </div>
          <a href="https://line.me/R/" target="_blank" rel="noopener noreferrer" className="button button-outline">
            <MessageCircle size={16} /> พูดคุยทาง LINE <ArrowRight size={15} />
          </a>
        </div>
        <div className="wrap footer-bottom">
          <span>© 2026 ATRIUM CURTAIN ATELIER</span>
          <span>ตั้งใจดูแลทุกพื้นที่ของคุณ</span>
        </div>
      </footer>
      <div className="mobile-bar">
        <a href="#estimate" className="button button-green">
          <Ruler size={16} /> คำนวณราคาด่วน
        </a>
        <a href="https://line.me/R/" target="_blank" rel="noopener noreferrer" className="button button-outline">
          <MessageCircle size={16} /> แชท LINE สอบถาม
        </a>
      </div>
    </>
  )
}

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <AtelierStrip />
        <Collection />
        <Estimator />
      </main>
      <Footer />
    </>
  )
}
