import { useEffect, useMemo, useState } from 'react'

const SHELTERS = [
  { id: 'BKR-03', name: 'Bunker-03', sector: 'CENTRAL', x: 210, y: 180, population: 842, capacity: 1000, resources: 72, status: 'ỔN ĐỊNH', freq: '7.20 MHz', note: 'Trạm y tế và cụm lọc nước hoạt động ổn định. Đang tiếp nhận bổ sung 80 chỗ.' },
  { id: 'HVN-07', name: 'Haven-07', sector: 'NORTH RIDGE', x: 170, y: 105, population: 610, capacity: 800, resources: 64, status: 'ỔN ĐỊNH', freq: '7.45 MHz', note: 'Đường tiếp tế phía bắc tạm chậm do bão tro. Liên lạc hai chiều bình thường.' },
  { id: 'IRN-12', name: 'Iron Hollow', sector: 'EAST SCRAPLINE', x: 390, y: 150, population: 430, capacity: 500, resources: 51, status: 'CẢNH BÁO', freq: '8.10 MHz', note: 'Thiếu linh kiện máy phát dự phòng. Đang chờ đoàn kỹ thuật từ Bunker-03.' },
  { id: 'SCT-09', name: 'Sector-9 Outpost', sector: 'SOUTH DUSTWAY', x: 280, y: 330, population: 390, capacity: 450, resources: 38, status: 'QUÁ TẢI', freq: '6.85 MHz', note: 'Ưu tiên tiếp nhận người bị thương và trẻ em. Tài nguyên dưới ngưỡng an toàn.' },
  { id: 'RED-02', name: 'Redwatch Station', sector: 'WEST PERIMETER', x: 100, y: 270, population: 120, capacity: 300, resources: 22, status: 'CẢNH BÁO', freq: '6.40 MHz', note: 'Bão tro che phủ tuyến tiếp cận phía tây. Trạm chuyển sang chế độ tiết kiệm.' },
  { id: 'DUS-05', name: 'Dustvale Refuge', sector: 'OUTER RING', x: 420, y: 320, population: 0, capacity: 260, resources: 0, status: 'MẤT LIÊN LẠC', freq: '---', note: 'Không có tín hiệu trong 14 giờ. Tạm ngừng điều phối di chuyển đến khu này.' },
]

const LOGS = [
  { time: '23:41', tag: 'ALERT', text: 'Bão phóng xạ cấp 3 tại SECTOR-7. Niêm phong tuyến Dustway.' },
  { time: '22:18', tag: 'RELAY', text: 'Kênh 7.20 MHz ổn định. Bunker-03 xác nhận nhận đoàn tiếp tế.' },
  { time: '20:52', tag: 'SIGNAL', text: 'Dustvale Refuge mất tín hiệu. Đang chờ trinh sát xác minh.' },
  { time: '19:10', tag: 'UPDATE', text: 'Sector-9 Outpost đạt 86% sức chứa. Ưu tiên ca y tế.' },
  { time: '17:36', tag: 'SUPPLY', text: 'Haven-07: lô nước lọc dự kiến đến sáng mai do bão tro.' },
]

const RADIO = [
  { time: '23:12', from: 'BKR-03', text: 'Đã mở thêm 80 chỗ tiếp nhận. Gửi danh sách trước khi di chuyển.' },
  { time: '21:44', from: 'IRN-12', text: 'Cần 02 bộ biến áp và dây dẫn cho máy phát chính.' },
  { time: '20:05', from: 'SCT-09', text: 'Nhận 12 người từ tuyến Nam. Yêu cầu bổ sung thuốc sơ cứu.' },
]

const STATUS_CLASS = {
  'ỔN ĐỊNH': 'ok',
  'CẢNH BÁO': 'warn',
  'QUÁ TẢI': 'warn',
  'MẤT LIÊN LẠC': 'danger',
}
const STATUS_VIET = {
  'ỔN ĐỊNH': 'ỔN ĐỊNH',
  'CẢNH BÁO': 'CẢNH BÁO',
  'QUÁ TẢI': 'QUÁ TẢI',
  'MẤT LIÊN LẠC': 'MẤT TÍN HIỆU',
}
const FILTERS = ['TẤT CẢ', 'ỔN ĐỊNH', 'CẢNH BÁO', 'QUÁ TẢI', 'MẤT LIÊN LẠC']

function toneFor(value) {
  if (value === 0) return 'danger'
  if (value < 40) return 'warn'
  return 'ok'
}

function formatClock(date) {
  return date.toLocaleTimeString('vi-VN', { hour12: false, hour: '2-digit', minute: '2-digit', second: '2-digit' })
}

export default function App() {
  const [selectedId, setSelectedId] = useState(SHELTERS[0].id)
  const [filter, setFilter] = useState('TẤT CẢ')
  const [clock, setClock] = useState(() => formatClock(new Date()))
  const [form, setForm] = useState({ callsign: '', freq: '', message: '' })
  const [sent, setSent] = useState(false)

  useEffect(() => {
    const t = setInterval(() => setClock(formatClock(new Date())), 1000)
    return () => clearInterval(t)
  }, [])

  const selected = useMemo(() => SHELTERS.find((s) => s.id === selectedId) || SHELTERS[0], [selectedId])
  const visible = useMemo(() => (filter === 'TẤT CẢ' ? SHELTERS : SHELTERS.filter((s) => s.status === filter)), [filter])
  const alerts = SHELTERS.filter((s) => s.status === 'CẢNH BÁO' || s.status === 'QUÁ TẢI' || s.status === 'MẤT LIÊN LẠC').length
  const totalPeople = SHELTERS.reduce((sum, s) => sum + s.population, 0)

  const onSubmit = (e) => {
    e.preventDefault()
    if (!form.callsign || !form.message) return
    setSent(true)
    setForm({ callsign: '', freq: '', message: '' })
    setTimeout(() => setSent(false), 4000)
  }

  return (
    <div className="terminal">
      <div className="scanlines" aria-hidden="true" />
      <div className="vignette" aria-hidden="true" />

      <header className="topbar">
        <div className="container topbar-inner">
          <div className="brand">
            <span className="brand-icon" aria-hidden="true">☢</span>
            <div>
              <div className="brand-name">ASHFALL NETWORK</div>
              <div className="brand-sub">TRẠM ĐIỀU PHỐI VÙNG XÁM // SHELTER GRID</div>
            </div>
          </div>
          <div className="topbar-right">
            <div className="sys-clock"><span className="mono-label">GZ TIME</span><strong>{clock}</strong></div>
            <div className="link-status"><span className="pulse" /> LINK STABLE</div>
            <a className="sos-btn" href="#signal">SOS / TÍN HIỆU</a>
          </div>
        </div>
      </header>

      <main className="container main">
        <div className="command-head">
          <div>
            <div className="eyebrow"><span className="line" /> COMMAND TERMINAL // YEAR 2189</div>
            <h1 className="command-title"><span className="title-muted">TRẠM ĐIỀU PHỐI</span> VÙNG XÁM</h1>
            <p className="command-sub">Theo dõi trạng thái các khu trú ẩn, vùng nhiễm và kênh liên lạc còn hoạt động trong tro tàn.</p>
          </div>
          <div className="grid-stats">
            <div className="gstat"><span className="gstat-val">{SHELTERS.length}</span><span className="gstat-lbl">KHU TRÚ ẨN</span></div>
            <div className="gstat"><span className="gstat-val">{totalPeople.toLocaleString('vi-VN')}</span><span className="gstat-lbl">CƯ DÂN</span></div>
            <div className="gstat"><span className="gstat-val danger">{alerts}</span><span className="gstat-lbl">CẢNH BÁO</span></div>
          </div>
        </div>

        <section className="grid-layout" aria-label="Bản đồ điều phối và chi tiết khu trú ẩn">
          <div className="map-shell">
            <div className="shell-head">
              <span>GRID MAP // GREY ZONE SECTOR OVERVIEW</span>
              <span className="shell-code">SCALE 1:25000</span>
            </div>
            <div className="map-stage">
              <svg viewBox="0 0 520 420" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Sơ đồ các khu trú ẩn Vùng Xám">
                <defs>
                  <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                    <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#22261f" strokeWidth="1"/>
                  </pattern>
                  <radialGradient id="hz" cx="50%" cy="50%" r="50%">
                    <stop offset="0%" stopColor="#d45a4a" stopOpacity="0.28"/>
                    <stop offset="100%" stopColor="#d45a4a" stopOpacity="0"/>
                  </radialGradient>
                </defs>
                <rect width="520" height="420" fill="#0d0f0c"/>
                <rect width="520" height="420" fill="url(#grid)"/>
                <path d="M20 350 L110 310 L200 340 L290 285 L390 315 L500 260" fill="none" stroke="#2d332a" strokeWidth="2"/>
                <path d="M40 90 L150 125 L235 95 L345 140 L475 105" fill="none" stroke="#2d332a" strokeWidth="2"/>
                <path d="M210 180 L170 105 M210 180 L390 150 M210 180 L280 330 M210 180 L100 270" fill="none" stroke="#4a4333" strokeWidth="1" strokeDasharray="3 5" opacity="0.7"/>
                <ellipse cx="338" cy="240" rx="86" ry="58" fill="url(#hz)"/>
                <ellipse cx="338" cy="240" rx="86" ry="58" fill="none" stroke="#d45a4a" strokeWidth="1" strokeDasharray="6 4" opacity="0.75"/>
                <text x="306" y="244" fill="#e07a72" fontSize="11" fontFamily="Share Tech Mono, monospace">SECTOR-7 // RAD LVL 3</text>
                <text x="22" y="400" fill="#5d6358" fontSize="10" fontFamily="Share Tech Mono, monospace">ASHFALL-NET // GZ-GRID // COORDS APPROXIMATE</text>
                {SHELTERS.map((s) => {
                  const tone = STATUS_CLASS[s.status]
                  const active = s.id === selectedId
                  const color = tone === 'ok' ? '#7fd46a' : tone === 'warn' ? '#e0a458' : '#d45a4a'
                  return (
                    <g key={s.id} className={`marker ${active ? 'active' : ''}`} onClick={() => setSelectedId(s.id)} onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && setSelectedId(s.id)} tabIndex={0} role="button" aria-label={`Chọn ${s.name}, trạng thái ${STATUS_VIET[s.status]}`}>
                      {active && <circle cx={s.x} cy={s.y} r="22" fill="none" stroke={color} strokeWidth="1" opacity="0.55" className="marker-ring"/>}
                      <circle cx={s.x} cy={s.y} r="6" fill={color}/>
                      <circle cx={s.x} cy={s.y} r="12" fill="none" stroke={color} strokeWidth="1" opacity="0.45"/>
                      <text x={s.x + 16} y={s.y - 3} fill="#e8e2d6" fontSize="12" fontFamily="Rajdhani, sans-serif" fontWeight="700">{s.name}</text>
                      <text x={s.x + 16} y={s.y + 11} fill={color} fontSize="9" fontFamily="Share Tech Mono, monospace">{s.id} / {STATUS_VIET[s.status]}</text>
                    </g>
                  )
                })}
              </svg>
              <div className="radar-sweep" aria-hidden="true" />
            </div>
            <div className="shell-foot">
              <span>CHỌN ĐIỂM TRÊN BẢN ĐỒ ĐỂ XEM CHI TIẾT</span>
              <span className="mono-label">NODES: 06 / ACTIVE: 05</span>
            </div>
          </div>

          <aside className="detail-shell">
            <div className="shell-head">
              <span>NODE DETAIL // {selected.id}</span>
              <span className={`dot-indicator ${STATUS_CLASS[selected.status]}`} />
            </div>
            <div className="detail-body">
              <div className="detail-sector mono-label">{selected.sector} SECTOR</div>
              <h2 className="detail-name">{selected.name}</h2>
              <div className={`detail-status ${STATUS_CLASS[selected.status]}`}>{STATUS_VIET[selected.status]}</div>
              <p className="detail-note">{selected.note}</p>
              <div className="detail-rows">
                <div className="drow"><span>DÂN SỐ / SỨC CHỨA</span><strong>{selected.population} / {selected.capacity}</strong></div>
                <div className="drow"><span>TẦN SỐ LIÊN LẠC</span><strong>{selected.freq}</strong></div>
                <div className="drow"><span>MÃ KHU</span><strong>{selected.id}</strong></div>
              </div>
              <div className="detail-resource">
                <div className="drow-head"><span className="mono-label">MỨC TÀI NGUYÊN</span><strong className={toneFor(selected.resources)}>{selected.resources}%</strong></div>
                <div className="rbar"><div className={`rfill ${toneFor(selected.resources)}`} style={{ width: `${selected.resources}%` }} /></div>
              </div>
              <div className="detail-foot mono-label">ASHFALL-NET // NODE RECORD</div>
            </div>
          </aside>
        </section>

        <section className="log-strip" aria-label="Nhật ký cảnh báo">
          <div className="log-label"><span className="pulse" /> LOG TRỰC TIẾP</div>
          <div className="log-track">
            <div className="log-content">
              {LOGS.concat(LOGS).map((l, i) => (
                <span className="log-item" key={`${l.time}-${i}`}>
                  <span className="log-time">[{l.time}]</span>{' '}
                  <span className={`log-tag ${l.tag === 'ALERT' ? 'danger' : l.tag === 'SIGNAL' ? 'warn' : 'ok'}`}>{l.tag}</span>{' '}
                  <span className="log-text">{l.text}</span>
                </span>
              ))}
            </div>
          </div>
        </section>

        <section className="panel" aria-label="Danh sách khu trú ẩn">
          <div className="panel-head">
            <div>
              <div className="eyebrow"><span className="line" /> SỔ TRẠNG THÁI</div>
              <h2 className="panel-title">DANH SÁCH NODE</h2>
            </div>
            <div className="filter-row">
              {FILTERS.map((f) => (
                <button key={f} className={`fbtn ${filter === f ? 'active' : ''}`} onClick={() => setFilter(f)}>{f}</button>
              ))}
            </div>
          </div>
          <div className="table-wrap">
            <table className="node-table">
              <thead>
                <tr><th>MÃ</th><th>KHU TRÚ ẨN</th><th>KHU VỰC</th><th>DÂN SỐ</th><th>TÀI NGUYÊN</th><th>TRẠNG THÁI</th></tr>
              </thead>
              <tbody>
                {visible.map((s) => (
                  <tr key={s.id} className={s.id === selectedId ? 'selected' : ''} onClick={() => setSelectedId(s.id)}>
                    <td className="mono">{s.id}</td>
                    <td className="node-name">{s.name}</td>
                    <td className="mono dim">{s.sector}</td>
                    <td className="mono">{s.population}/{s.capacity}</td>
                    <td className="mono"><span className={toneFor(s.resources)}>{s.resources}%</span></td>
                    <td><span className={`mini-badge ${STATUS_CLASS[s.status]}`}>{STATUS_VIET[s.status]}</span></td>
                  </tr>
                ))}
                {visible.length === 0 && <tr><td colSpan="6" className="empty-cell">KHÔNG CÓ NODE PHÙ HỢP</td></tr>}
              </tbody>
            </table>
          </div>
        </section>

        <section className="lower-grid">
          <div className="panel radio-panel">
            <div className="panel-head compact">
              <div>
                <div className="eyebrow"><span className="line" /> SÓNG VÔ TUYẾN</div>
                <h2 className="panel-title">BẢN TIN KÊNH 7.2</h2>
              </div>
              <span className="mono-label">RX / 24H</span>
            </div>
            <div className="radio-list">
              {RADIO.map((r) => (
                <div className="radio-item" key={`${r.time}-${r.from}`}>
                  <div className="radio-meta"><span className="mono">{r.time}</span><span className="radio-from">{r.from}</span></div>
                  <p>{r.text}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="panel signal-panel" id="signal">
            <div className="panel-head compact">
              <div>
                <div className="eyebrow"><span className="line" /> KÊNH KHẨN CẤP</div>
                <h2 className="panel-title">GỬI TÍN HIỆU</h2>
              </div>
              <span className="mono-label">TX / OPEN</span>
            </div>
            <form className="signal-form" onSubmit={onSubmit}>
              <label className="field">
                <span>MÃ ĐỊNH DANH / CALLSIGN</span>
                <input className="field-input" value={form.callsign} onChange={(e) => setForm({ ...form, callsign: e.target.value })} placeholder="VD: GZ-2041" required />
              </label>
              <label className="field">
                <span>TẦN SỐ / KÊNH (KHÔNG BẮT BUỘC)</span>
                <input className="field-input" value={form.freq} onChange={(e) => setForm({ ...form, freq: e.target.value })} placeholder="VD: 7.20 MHz" />
              </label>
              <label className="field">
                <span>NỘI DUNG TÍN HIỆU</span>
                <textarea className="field-input field-area" rows="4" value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} placeholder="Vị trí, số người, nhu cầu hỗ trợ..." required />
              </label>
              <button className="tx-btn" type="submit">▶ PHÁT TÍN HIỆU</button>
              {sent && <div className="tx-ok">✓ TÍN HIỆU ĐÃ VÀO HÀNG ĐỢI ĐIỀU PHỐI.</div>}
            </form>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="container footer-inner">
          <div className="footer-brand">☢ ASHFALL NETWORK</div>
          <div className="footer-spec mono-label">RELAY 7.20 // GRID ACTIVE // © 2189 ASHFALL NETWORK. ALL RIGHTS RESERVED.</div>
        </div>
      </footer>
    </div>
  )
}
