'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useState, type CSSProperties } from 'react'
import { ArrowLeft, ArrowRight, MessageCircle } from 'lucide-react'
import { fabricColors, type Curtain } from '@/lib/curtains'

export function ProductDetail({ product }: { product: Curtain }) {
  const [color, setColor] = useState(0)
  const [rail, setRail] = useState(product.slug === 'modern-roller' ? 'ระบบม่านม้วน' : 'รางมาตรฐาน')
  const [width, setWidth] = useState('200')
  const [height, setHeight] = useState('250')
  const valid = Number(width) > 0 && Number(height) > 0 && Number(width) <= 2000 && Number(height) <= 2000
  const price = valid ? Math.ceil(((Number(width) * Number(height)) / 10000) * product.price / 100) * 100 : 0
  const text = `สนใจผ้าม่าน Atrium รุ่น ${product.name} สี${fabricColors[color].name} ${rail} ขนาด ${width} x ${height} ซม. ราคาประเมิน ${price.toLocaleString('th-TH')} บาท`
  const specs = [
    ['เนื้อผ้า', product.material],
    ['การกันแสง', product.blocking],
    ['การกันรังสี UV', 'กรุณายืนยันกับร้าน'],
    ['น้ำหนักผ้า', product.weight],
    ['รูปแบบหัวผ้าที่รองรับ', product.headings],
    ['การดูแลรักษา', product.care],
  ]
  const rails = product.slug === 'modern-roller' ? ['ระบบม่านม้วน'] : ['รางมาตรฐาน', 'รางโชว์', 'รางมอเตอร์']

  return (
    <main className="product-page">
      <header className="product-header">
        <Link href="/#collection" className="product-back">
          <ArrowLeft size={16} /> กลับไปยังคอลเลกชัน
        </Link>
        <Link href="/" className="product-brand">
          ATRIUM <small>CURTAIN ATELIER</small>
        </Link>
        <a href="https://line.me/R/" target="_blank" rel="noopener noreferrer" className="product-header-line">
          <MessageCircle size={16} /> สอบถามทาง LINE
        </a>
      </header>
      <div className="wrap product-layout">
        <div className="product-visuals">
          <div className="product-main-image">
            <Image
              src={product.image}
              alt={`ภาพระยะใกล้เนื้อผ้า ${product.thai}`}
              fill
              priority
              sizes="(max-width: 640px) 60vw, 45vw"
              quality={80}
            />
            <span>สัมผัสของผืนผ้า / {product.name}</span>
          </div>
          <div className="product-room-image">
            <Image
              src={product.room}
              alt={`ภาพตัวอย่างบรรยากาศห้องสำหรับ ${product.name}`}
              fill
              sizes="(max-width: 640px) 40vw, 45vw"
              quality={78}
            />
            <span>ภาพบรรยากาศห้องตัวอย่าง</span>
          </div>
        </div>
        <div className="product-content">
          <div className="eyebrow">
            <span /> ATRIUM COLLECTION
          </div>
          <h1>{product.name}</h1>
          <div className="product-subtitle">{product.thai}</div>
          <p className="product-description">{product.description}</p>
          <p className="product-starting">
            เริ่มต้น <strong>฿{product.price.toLocaleString('th-TH')}</strong> / ตร.ม.
          </p>
          <div className="product-divider" />
          <h2>รายละเอียดผืนผ้า</h2>
          <table className="spec-table">
            <tbody>
              {specs.map(([label, value]) => (
                <tr key={label}>
                  <th scope="row">{label}</th>
                  <td>{value}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className="product-disclaimer">ข้อมูลคุณสมบัติและราคาเป็นตัวอย่าง กรุณายืนยันกับร้านก่อนสั่งซื้อ</p>
          <div className="product-divider" />
          <div className="config-heading">
            <div>
              <div className="eyebrow">
                <span /> BESPOKE SPECIFICATION
              </div>
              <h2>ปรับสเปกและประเมินราคา</h2>
            </div>
            <span>01 — 03</span>
          </div>
          <div className="config-field">
            <div className="config-label">
              01 &nbsp; เลือกสีผ้า <span>{fabricColors[color].name}</span>
            </div>
            <div className="swatches" role="group" aria-label="เลือกสีผ้า">
              {fabricColors.map((item, i) => (
                <button
                  type="button"
                  key={item.name}
                  className={`swatch ${color === i ? 'selected' : ''}`}
                  style={{ '--swatch': item.color } as CSSProperties}
                  onClick={() => setColor(i)}
                  aria-label={item.name}
                  aria-pressed={color === i}
                />
              ))}
            </div>
          </div>
          <div className="config-field">
            <div className="config-label">02 &nbsp; เลือกชนิดราง</div>
            <div className="weave-options" role="group" aria-label="เลือกชนิดราง">
              {rails.map(item => (
                <button
                  type="button"
                  key={item}
                  className={rail === item ? 'active' : ''}
                  onClick={() => setRail(item)}
                  aria-pressed={rail === item}
                >
                  {item}
                </button>
              ))}
            </div>
          </div>
          <div className="config-field">
            <div className="config-label">03 &nbsp; ขนาดหน้าต่างโดยประมาณ</div>
            <div className="dimensions">
              <label>
                ความกว้าง{' '}
                <span>
                  <input
                    type="number"
                    min="1"
                    max="2000"
                    value={width}
                    onChange={e => setWidth(e.target.value)}
                    aria-label="ความกว้าง เซนติเมตร"
                  />{' '}
                  ซม.
                </span>
              </label>
              <div className="multiply">×</div>
              <label>
                ความสูง{' '}
                <span>
                  <input
                    type="number"
                    min="1"
                    max="2000"
                    value={height}
                    onChange={e => setHeight(e.target.value)}
                    aria-label="ความสูง เซนติเมตร"
                  />{' '}
                  ซม.
                </span>
              </label>
            </div>
            {!valid && <p className="validation">กรุณาระบุขนาดตั้งแต่ 1 ถึง 2,000 ซม.</p>}
          </div>
          <div className="product-total">
            <div>
              ราคาประเมินเบื้องต้น
              <small>คำนวณจากพื้นที่ × ราคาเริ่มต้น ไม่รวมค่าราง</small>
            </div>
            <strong aria-live="polite">{valid ? `฿${price.toLocaleString('th-TH')}` : '—'}</strong>
          </div>
          <a
            className={`button button-green full ${!valid ? 'disabled' : ''}`}
            href={valid ? `https://line.me/R/msg/text/?${encodeURIComponent(text)}` : undefined}
            target="_blank"
            rel="noopener noreferrer"
          >
            <MessageCircle size={16} /> ส่งสเปคและราคานี้เข้า LINE <ArrowRight size={15} />
          </a>
          <p className="product-disclaimer">แชร์ข้อความผ่าน LINE แล้วเลือกผู้รับที่ต้องการ ราคาจริงขึ้นอยู่กับหน้างานและอุปกรณ์</p>
        </div>
      </div>
      <div className="mobile-bar">
        <Link href="/#estimate" className="button button-green">
          คำนวณราคาด่วน
        </Link>
        <a href="https://line.me/R/" target="_blank" rel="noopener noreferrer" className="button button-outline">
          <MessageCircle size={16} /> แชท LINE สอบถาม
        </a>
      </div>
    </main>
  )
}
