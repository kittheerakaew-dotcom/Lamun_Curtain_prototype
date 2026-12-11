import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { curtains } from '@/lib/curtains'

export function Collection() {
  return (
    <section id="collection" className="collection section">
      <div className="wrap">
        <div className="collection-heading section-heading">
          <div>
            <div className="eyebrow">
              <span /> THE COLLECTION
            </div>
            <h2>ผืนผ้าที่ใช่ ในแบบของคุณ</h2>
            <p>คัดสรรเนื้อผ้าและดีไซน์ เพื่อทุกความรู้สึกของการอยู่บ้าน</p>
          </div>
          <span className="collection-count">01 — 04</span>
        </div>
        <div className="collection-grid">
          {curtains.map((item, i) => (
            <Link href={`/curtains/${item.slug}`} className="collection-card" key={item.slug}>
              <div className="collection-image">
                <Image
                  src={item.image}
                  alt={`เนื้อผ้า ${item.thai} รุ่น ${item.name}`}
                  fill
                  sizes="(max-width: 640px) 78vw, (max-width: 900px) 46vw, 24vw"
                  quality={78}
                />
                <span className="collection-number">0{i + 1}</span>
                <span className="collection-arrow" aria-hidden="true">
                  <ArrowRight size={17} />
                </span>
              </div>
              <div className="collection-info">
                <div>
                  <h3>{item.name}</h3>
                  <p>{item.thai}</p>
                </div>
                <span>เริ่มต้น ฿{item.price.toLocaleString('th-TH')} / ตร.ม.</span>
              </div>
            </Link>
          ))}
        </div>
        <p className="collection-note">
          ภาพ ราคา และข้อมูลคุณสมบัติเป็นตัวอย่างเพื่อประกอบการออกแบบ กรุณาสอบถามรายละเอียดจริงกับร้าน
        </p>
      </div>
    </section>
  )
}
