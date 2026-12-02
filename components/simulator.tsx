'use client'

import { useEffect, useState, type CSSProperties, type MouseEvent } from 'react'
import { ArrowRight, Building2, Mountain, Waves, Trees, Sun, Moon, PanelsTopLeft, Search, X, ZoomIn, ZoomOut } from 'lucide-react'
import { fabricColors } from '@/lib/curtains'

const scenes = [
  { name: 'วิวเมือง / คอนโด', image: '/outdoor-city.png', icon: Building2 },
  { name: 'ธรรมชาติ / ภูเขา', image: '/outdoor-mountain.png', icon: Mountain },
  { name: 'ริมทะเล', image: '/outdoor-ocean.png', icon: Waves },
  { name: 'สวนร่มรื่น', image: '/outdoor-garden.png', icon: Trees },
]
const weaves = [
  {
    name: 'โปร่งแสง',
    texture: '/texture-sheer.png',
    opacity: 0.53,
    lightBlock: 'กรองแสงนุ่มนวล ~45%',
    detail: 'เส้นใยบางเบา โปร่งสบายตา ช่วยลดแสงจ้าและเพิ่มความเป็นส่วนตัวช่วงกลางวัน',
  },
  {
    name: 'ลินินธรรมชาติ',
    texture: '/texture-linen.png',
    opacity: 0.84,
    lightBlock: 'กรองแสงพอดี ~80%',
    detail: 'ผิวสัมผัสลายทอธรรมชาติ ให้บรรยากาศอบอุ่น ละมุนตา เข้ากับทุกมุมบ้าน',
  },
  {
    name: 'ทึบแสง',
    texture: '/texture-blackout.png',
    opacity: 1,
    lightBlock: 'กันแสงและ UV ~98%',
    detail: 'เนื้อผ้าทอแน่นช่วยกันแสงแดดและความร้อนได้ดีเยี่ยม เหมาะสำหรับห้องนอน',
  },
]
const clamp = (value: number) => Math.max(0, Math.min(1, value))

export function Simulator() {
  const [scene, setScene] = useState(3)
  const [color, setColor] = useState(0)
  const [weave, setWeave] = useState(1)
  const [time, setTime] = useState(10)
  const [closed, setClosed] = useState(false)
  const [zoomOpen, setZoomOpen] = useState(false)
  const [zoomLevel, setZoomLevel] = useState(2)
  const [pan, setPan] = useState({ x: 50, y: 50 })

  useEffect(() => {
    if (!zoomOpen) return
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setZoomOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [zoomOpen])

  function handleSwatchMove(e: MouseEvent<HTMLDivElement>) {
    const rect = e.currentTarget.getBoundingClientRect()
    const x = Math.max(0, Math.min(100, ((e.clientX - rect.left) / rect.width) * 100))
    const y = Math.max(0, Math.min(100, ((e.clientY - rect.top) / rect.height) * 100))
    setPan({ x, y })
  }

  const night = clamp((time - 18.5) / 3.5)
  const morning = clamp((9 - time) / 3)
  const sunset = clamp(1 - Math.abs(time - 18) / 2.5)
  const afternoon = clamp(1 - Math.abs(time - 14) / 5)
  const timeLabel = `${String(Math.floor(time)).padStart(2, '0')}:${time % 1 ? '30' : '00'}`
  const stageStyle = {
    '--fabric-texture': `url(${weaves[weave].texture})`,
    '--fabric-color': fabricColors[color].color,
    '--fabric-opacity': weaves[weave].opacity,
    '--fabric-brightness': 1 - night * 0.24,
    '--outdoor-brightness': 1 - night * 0.9 - morning * 0.08,
    '--outdoor-night': night * 0.96,
    '--outdoor-morning': morning * 0.2,
    '--outdoor-sunset': sunset * 0.43,
    '--curtain-warmth': night * 0.35 + sunset * 0.18,
    '--sunbeam': afternoon * (closed ? [0.2, 0.11, 0][weave] : 0.2),
    '--night-lights': night,
  } as CSSProperties

  return (
    <section id="simulator" className="simulator section">
      <div className="wrap">
        <div className="section-heading simulator-heading">
          <div>
            <div className="eyebrow"><span /> สตูดิโอจำลองบรรยากาศ</div>
            <h2>ให้แสงเล่าเรื่องบ้านของคุณ</h2>
            <p>เลือกวิว ผืนผ้า และช่วงเวลาที่ชอบ แล้วสัมผัสบรรยากาศในแบบของคุณ</p>
          </div>
          <a href="#collection" className="text-link">ค้นหาผ้าม่านที่ใช่ <ArrowRight size={17} /></a>
        </div>
        <div className="studio-shell">
          <div className="scene-tabs" role="group" aria-label="เลือกวิวภายนอก">
            {scenes.map((item, i) => {
              const Icon = item.icon
              return (
                <button
                  key={item.name}
                  type="button"
                  onClick={() => setScene(i)}
                  aria-pressed={scene === i}
                  className={scene === i ? 'active' : ''}
                >
                  <Icon size={16} />{item.name}
                </button>
              )
            })}
          </div>
          <div className="studio-stage" style={stageStyle}>
            <div
              className="window-view"
              role="img"
              aria-label={`ภาพจำลอง${scenes[scene].name} เวลา ${timeLabel} ผ้าสี${fabricColors[color].name} แบบ${weaves[weave].name} ${closed ? 'ปิดม่าน' : 'รวบเก็บม่าน'}`}
            >
              <img key={scenes[scene].image} src={scenes[scene].image} alt="" className="outdoor-image object-cover" decoding="async" />
              <div className="outdoor-morning" />
              <div className="outdoor-sunset" />
              <div className="outdoor-night" />
              <div className={`night-lights ${scene === 0 ? 'city-lights' : 'stars'}`} />
              <div className="window-mullions" />
              <div className="window-reflection" />
              <div className="window-sunbeam" />
              <div className={`curtain-side photo-left ${closed ? 'is-closed' : ''}`}>
                <div className="photo-state photo-gathered"><div className="photo-fabric" /></div>
                <div className="photo-state photo-draped"><div className="photo-fabric" /></div>
              </div>
              <div className={`curtain-side photo-right ${closed ? 'is-closed' : ''}`}>
                <div className="photo-state photo-gathered"><div className="photo-fabric" /></div>
                <div className="photo-state photo-draped"><div className="photo-fabric" /></div>
              </div>
              <div className="curtain-rail" aria-hidden="true" />
            </div>
            <div className="stage-top">
              <span><span className="preview-dot" /> ภาพจำลองบรรยากาศ</span>
              <span>{timeLabel} น.</span>
            </div>
            <button
              type="button"
              className="texture-card"
              onClick={() => { setZoomLevel(2); setPan({ x: 50, y: 50 }); setZoomOpen(true) }}
              aria-label={`คลิกเพื่อซูมดูเนื้อผ้า ${weaves[weave].name} สี${fabricColors[color].name}`}
            >
              <div className="texture-sample" />
              <div>
                <span><Search size={13} /> ซูมดูเนื้อผ้า</span>
                <strong>{weaves[weave].name}</strong>
                <small>{fabricColors[color].name}</small>
              </div>
            </button>
            <button type="button" className="curtain-toggle" aria-pressed={closed} onClick={() => setClosed(!closed)}>
              <PanelsTopLeft size={16} />{closed ? 'รวบเก็บม่าน' : 'ปิดม่าน'}
            </button>
          </div>
          <div className="studio-controls">
            <div className="studio-fabric">
              <div className="control-title">เลือกสีและเนื้อผ้า</div>
              <p>สีที่เลือก: <strong>{fabricColors[color].name}</strong></p>
              <div className="swatches" role="group" aria-label="เลือกสีผ้าม่าน">
                {fabricColors.map((item, i) => (
                  <button
                    type="button"
                    key={item.name}
                    className={`swatch ${color === i ? 'selected' : ''}`}
                    style={{ '--swatch': item.color } as CSSProperties}
                    onClick={() => { setColor(i); setClosed(true) }}
                    aria-label={item.name}
                    aria-pressed={color === i}
                  />
                ))}
              </div>
              <div className="weave-options" role="group" aria-label="เลือกเนื้อผ้า">
                {weaves.map((item, i) => (
                  <button
                    type="button"
                    key={item.name}
                    className={weave === i ? 'active' : ''}
                    aria-pressed={weave === i}
                    onClick={() => { setWeave(i); setClosed(true) }}
                  >
                    {item.name}
                  </button>
                ))}
              </div>
            </div>
            <div className="studio-time">
              <div className="time-heading">
                <div>
                  <div className="control-title">ปรับช่วงเวลาของวัน</div>
                  <p>เลื่อนเพื่อเปลี่ยนแสงและบรรยากาศ</p>
                </div>
                <strong>{timeLabel} <small>น.</small></strong>
              </div>
              <div className="timeline">
                <Sun size={18} />
                <input
                  type="range"
                  min="6"
                  max="22"
                  step="0.5"
                  value={time}
                  onChange={e => setTime(Number(e.target.value))}
                  aria-label="ช่วงเวลาของวัน"
                  aria-valuetext={`${timeLabel} นาฬิกา`}
                />
                <Moon size={17} />
              </div>
              <div className="time-markers">
                <span>06:00<br /><small>เช้าตรู่</small></span>
                <span>14:00<br /><small>แดดบ่ายจัด</small></span>
                <span>18:00<br /><small>ยามเย็น</small></span>
                <span>22:00<br /><small>กลางคืน</small></span>
              </div>
            </div>
          </div>
        </div>
        <p className="sim-disclaimer">ภาพและแสงเป็นการจำลองเพื่อประกอบการตัดสินใจ สีและคุณสมบัติจริงอาจแตกต่างกัน</p>
      </div>

      {zoomOpen && (
        <div
          className="texture-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={`ขยายดูเนื้อผ้า ${weaves[weave].name} สี${fabricColors[color].name}`}
          onClick={() => setZoomOpen(false)}
        >
          <div className="texture-modal" style={stageStyle} onClick={e => e.stopPropagation()}>
            <div className="texture-modal-head">
              <div>
                <span className="texture-modal-tag"><Search size={13} /> ขยายดูลายทอและเนื้อผ้า</span>
                <h3>{weaves[weave].name} — สี{fabricColors[color].name}</h3>
              </div>
              <button type="button" className="texture-modal-close" onClick={() => setZoomOpen(false)} aria-label="ปิดหน้าต่างซูมเนื้อผ้า">
                <X size={18} />
              </button>
            </div>

            <div
              className="texture-zoom-canvas"
              onMouseMove={handleSwatchMove}
              onMouseLeave={() => setPan({ x: 50, y: 50 })}
              style={{
                backgroundSize: `${zoomLevel === 1 ? 260 : zoomLevel === 2 ? 420 : 620}px`,
                backgroundPosition: `${pan.x}% ${pan.y}%`,
              }}
            >
              <div className="texture-zoom-badge">{zoomLevel}× • เลื่อนเมาส์เพื่อสำรวจลายทอ</div>
            </div>

            <div className="texture-modal-meta">
              <div className="texture-zoom-controls" role="group" aria-label="ระดับการซูม">
                <button
                  type="button"
                  onClick={() => setZoomLevel(z => Math.max(1, z - 1))}
                  disabled={zoomLevel <= 1}
                  aria-label="ซูมออก"
                >
                  <ZoomOut size={15} />
                </button>
                {[1, 2, 3].map(level => (
                  <button
                    key={level}
                    type="button"
                    className={zoomLevel === level ? 'active' : ''}
                    onClick={() => setZoomLevel(level)}
                  >
                    {level}×
                  </button>
                ))}
                <button
                  type="button"
                  onClick={() => setZoomLevel(z => Math.min(3, z + 1))}
                  disabled={zoomLevel >= 3}
                  aria-label="ซูมเข้า"
                >
                  <ZoomIn size={15} />
                </button>
              </div>
              <span className="texture-light-pill">{weaves[weave].lightBlock}</span>
            </div>

            <p className="texture-modal-desc">{weaves[weave].detail}</p>

            <div className="texture-modal-switchers">
              <div className="swatches" role="group" aria-label="เปลี่ยนสีผ้าในโหมดซูม">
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
              <div className="weave-options" role="group" aria-label="เปลี่ยนเนื้อผ้าในโหมดซูม">
                {weaves.map((item, i) => (
                  <button
                    type="button"
                    key={item.name}
                    className={weave === i ? 'active' : ''}
                    aria-pressed={weave === i}
                    onClick={() => setWeave(i)}
                  >
                    {item.name}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
