'use client'

import { useState, type ChangeEvent } from 'react'
import { ArrowRight, Camera, Check, MessageCircle } from 'lucide-react'

const fabrics = [
  { name: 'ผ้าม่านจีบ', rate: 950 },
  { name: 'ม่านลอน', rate: 1200 },
  { name: 'ม่านม้วน', rate: 850 },
]

const MAX_PHOTO_BYTES = 10 * 1024 * 1024 // 10 MB

export function Estimator() {
  const [fabric, setFabric] = useState(0)
  const [width, setWidth] = useState('200')
  const [height, setHeight] = useState('250')
  const [photo, setPhoto] = useState<File | null>(null)
  const [message, setMessage] = useState('')
  const valid = Number(width) > 0 && Number(height) > 0 && Number(width) <= 2000 && Number(height) <= 2000
  const price = valid ? Math.ceil(((Number(width) * Number(height)) / 10000) * fabrics[fabric].rate / 100) * 100 : 0
  const shareText = `สนใจประเมินราคาผ้าม่าน Atrium ${fabrics[fabric].name} ขนาด ${width} x ${height} ซม. ราคาประเมิน ${price.toLocaleString('th-TH')} บาท`

  function handlePhotoSelect(e: ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0] ?? null
    if (!file) {
      setPhoto(null)
      setMessage('')
      return
    }
    if (!file.type.startsWith('image/')) {
      setPhoto(null)
      setMessage('กรุณาเลือกไฟล์รูปภาพเท่านั้น (JPG, PNG, WebP หรือ HEIC)')
      return
    }
    if (file.size > MAX_PHOTO_BYTES) {
      setPhoto(null)
      setMessage('ขนาดไฟล์รูปภาพต้องไม่เกิน 10 MB')
      return
    }
    setPhoto(file)
    setMessage('')
  }

  async function sharePhoto() {
    if (!photo) return
    if (navigator.canShare?.({ files: [photo] })) {
      try {
        await navigator.share({ files: [photo], text: 'ขอประเมินราคาผ้าม่าน Atrium จากรูปหน้าต่าง' })
      } catch {
        setMessage('หากยังไม่ได้แชร์ สามารถแนบรูปในแชท LINE ได้โดยตรง')
      }
    } else {
      setMessage('อุปกรณ์นี้ไม่รองรับการแชร์รูปโดยตรง กรุณาแนบรูปในแชท LINE')
    }
  }

  return (
    <section id="estimate" className="estimate section">
      <div className="wrap estimate-layout">
        <div className="estimate-intro">
          <div className="eyebrow">
            <span /> BESPOKE ESTIMATE
          </div>
          <h2>
            ประเมินราคาง่าย ๆ
            <br />
            ใน <em>3 ขั้นตอน</em>
          </h2>
          <p>มีหน้าต่างในใจแล้วใช่ไหม? ลองคำนวณราคาเบื้องต้นได้เลย ไม่ต้องรอนาน</p>
          <div className="estimate-promise">
            <span>
              <Check size={15} />
            </span>{' '}
            ไม่มีค่าใช้จ่ายในการประเมินและวัดพื้นที่
          </div>
        </div>
        <div className="estimate-card">
          <div className="step">
            <div className="step-number">01</div>
            <div className="step-content">
              <h3>เลือกชนิดผ้าที่ชอบ</h3>
              <div className="fabric-options" role="group" aria-label="เลือกชนิดผ้า">
                {fabrics.map((item, i) => (
                  <button
                    type="button"
                    key={item.name}
                    className={fabric === i ? 'active' : ''}
                    onClick={() => setFabric(i)}
                    aria-pressed={fabric === i}
                  >
                    {item.name}
                  </button>
                ))}
              </div>
            </div>
          </div>
          <div className="step">
            <div className="step-number">02</div>
            <div className="step-content">
              <h3>ใส่ขนาดหน้าต่างคร่าว ๆ</h3>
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
          </div>
          <div className="step result-step">
            <div className="step-number">03</div>
            <div className="step-content">
              <div className="result">
                <div>
                  <h3>ราคาประเมินเบื้องต้น</h3>
                  <p>ราคาอาจเปลี่ยนแปลงตามหน้างานและชนิดผ้า</p>
                </div>
                <strong aria-live="polite">{valid ? `฿${price.toLocaleString('th-TH')}` : '—'}</strong>
              </div>
              <a
                className={`button button-green full ${!valid ? 'disabled' : ''}`}
                href={valid ? `https://line.me/R/msg/text/?${encodeURIComponent(shareText)}` : undefined}
                target="_blank"
                rel="noopener noreferrer"
              >
                <MessageCircle size={16} /> ส่งยอดนี้เข้า LINE <ArrowRight size={15} />
              </a>
              <label className="button button-outline full upload">
                <Camera size={16} /> ถ่ายรูปหน้าต่างให้ร้านช่วยประเมิน
                <input type="file" accept="image/*" capture="environment" onChange={handlePhotoSelect} />
              </label>
              {photo && (
                <div className="photo-selected">
                  <span>เลือกรูปแล้ว: {photo.name}</span>
                  <button type="button" onClick={sharePhoto}>
                    แชร์รูป
                  </button>
                </div>
              )}
              {message && (
                <p className="photo-message" role="status">
                  {message}
                </p>
              )}
              <p className="estimate-note">ราคาเป็นเพียงตัวอย่างการประเมิน ยังไม่ใช่ใบเสนอราคาจริง</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
