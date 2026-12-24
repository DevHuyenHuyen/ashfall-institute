import { useMemo, useState } from 'react'

const SHELTERS = [
  { id: 'BKR-03', name: 'Bunker-03', sector: 'Central', population: 842, capacity: 1000, resources: 72, status: 'ỔN ĐỊNH', note: 'Có trạm y tế và máy lọc nước hoạt động.' },
  { id: 'HVN-07', name: 'Haven-07', sector: 'North Ridge', population: 610, capacity: 800, resources: 64, status: 'ỔN ĐỊNH', note: 'Nhận người tị nạn theo lịch tiếp tế.' },
  { id: 'IRN-12', name: 'Iron Hollow', sector: 'East Scrapline', population: 430, capacity: 500, resources: 51, status: 'CẢNH BÁO', note: 'Thiếu linh kiện máy phát, cần hỗ trợ kỹ thuật.' },
  { id: 'SCT-09', name: 'Sector-9 Outpost', sector: 'South Dustway', population: 390, capacity: 450, resources: 38, status: 'QUÁ TẢI', note: 'Ưu tiên nhóm có người bị thương hoặc trẻ em.' },
  { id: 'RED-02', name: 'Redwatch Station', sector: 'West Perimeter', population: 120, capacity: 300, resources: 22, status: 'CẢNH BÁO', note: 'Bão tro ảnh hưởng đường tiếp cận phía tây.' },
  { id: 'DUS-05', name: 'Dustvale Refuge', sector: 'Outer Ring', population: 0, capacity: 260, resources: 0, status: 'MẤT LIÊN LẠC', note: 'Mất tín hiệu 14 giờ. Không điều phối di chuyển đến khu này.' },
]

const NEWS = [
  { id: 'BN-2189-041', tag: 'CẢNH BÁO BỨC XẠ', tone: 'danger', date: '23.12.2189', title: 'Bão phóng xạ cấp 3 tại Sector-7', desc: 'Tạm dừng di chuyển ngoài trời tại Sector-7 và tuyến Dustway từ 18:00 đến 06:00. Các khu trú ẩn lân cận chuyển sang chế độ niêm phong.' },
  { id: 'BN-2189-039', tag: 'TIẾP TẾ', tone: 'warn', date: '21.12.2189', title: 'Đoàn tiếp tế hướng North Ridge bị chậm', desc: 'Đoàn tiếp tế nước sạch và vật tư y tế cho Haven-07 dự kiến trễ 6 giờ do bão tro. Kênh liên lạc dự phòng đã được mở.' },
  { id: 'BN-2189-036', tag: 'CẬP NHẬT TRÚ ẨN', tone: 'ok', date: '19.12.2189', title: 'Bunker-03 mở thêm khu tiếp nhận tạm thời', desc: 'Bunker-03 mở thêm 80 chỗ tiếp nhận tạm thời cho người sống sót từ tuyến Central. Ưu tiên đăng ký trước qua kênh liên lạc.' },
]

const GUIDES = [
  { title: 'Khi gặp bão phóng xạ', text: 'Tìm nơi che chắn kín, tắt thiết bị không cần thiết, theo dõi bản tin cảnh báo và chỉ di chuyển khi có thông báo an toàn.' },
  { title: 'Liên lạc khẩn cấp', text: 'Giữ thông điệp ngắn: vị trí, số người, tình trạng thương vong, nhu cầu cấp cứu. Không chiếm kênh nếu không khẩn cấp.' },
  { title: 'Nước và tiếp tế', text: 'Ưu tiên nước đã lọc/đun sôi. Không dùng nguồn nước gần khu có dấu hiệu nhiễm tro hoặc chất thải công nghiệp.' },
  { title: 'Di chuyển giữa các khu', text: 'Chỉ đi theo tuyến được xác nhận. Tránh khu mất liên lạc và khu có cảnh báo bức xạ đang hoạt động.' },
]

const STATS = [
  { value: '06', label: 'Khu trú ẩn trong mạng lưới' },
  { value: '2.392', label: 'Cư dân đang được ghi nhận' },
  { value: '03', label: 'Kênh liên lạc đang mở' },
  { value: '24/7', label: 'Giám sát cảnh báo Vùng Xám' },
]

function StatusBadge({ status }) {
  const map = {
    'ỔN ĐỊNH': 'badge badge-ok',
    'CẢNH BÁO': 'badge badge-warn',
    'QUÁ TẢI': 'badge badge-warn',
    'MẤT LIÊN LẠC': 'badge badge-danger',
    'CẢNH BÁO BỨC XẠ': 'badge badge-danger',
    'TIẾP TẾ': 'badge badge-warn',
    'CẬP NHẬT TRÚ ẨN': 'badge badge-ok',
  }
  return <span className={map[status] || 'badge'}>{status}</span>
}

function resourceTone(value) {
  if (value === 0) return 'danger'
  if (value < 40) return 'warn'
  return 'ok'
}

export default function App() {
  const [query, setQuery] = useState('')
  const [filter, setFilter] = useState('TẤT CẢ')
  const [form, setForm] = useState({ name: '', channel: '', location: '', message: '' })
  const [sent, setSent] = useState(false)

  const filteredShelters = useMemo(() => {
    return SHELTERS.filter((s) => {
      const text = `${s.id} ${s.name} ${s.sector} ${s.note}`.toLowerCase()
      const matchQuery = text.includes(query.toLowerCase())
      const matchFilter = filter === 'TẤT CẢ' ? true : s.status === filter
      return matchQuery && matchFilter
    })
  }, [query, filter])

  const onSubmit = (e) => {
    e.preventDefault()
    if (!form.name || !form.channel || !form.message) return
    setSent(true)
    setForm({ name: '', channel: '', location: '', message: '' })
    setTimeout(() => setSent(false), 4500)
  }

  return (
    <div className="app">
      <div className="noise" aria-hidden="true" />
      <header className="topbar">
        <div className="container topbar-inner">
          <div className="brand-mark">
            <span className="brand-icon">☢</span>
            <div>
              <div className="brand-name">ASHFALL NETWORK</div>
              <div className="brand-sub">MẠNG LƯỚI KHU TRÚ ẨN // VÙNG XÁM</div>
            </div>
          </div>
          <nav className="nav">
            <a href="#shelters">Khu trú ẩn</a>
            <a href="#news">Bản tin</a>
            <a href="#guide">Hướng dẫn</a>
            <a href="#contact" className="nav-cta">Gửi tín hiệu</a>
          </nav>
        </div>
      </header>

      <div className="ticker">
        <div className="ticker-label">CẢNH BÁO</div>
        <div className="ticker-track">
          <div className="ticker-content">
            <span>⚠ BÃO PHÓNG XẠ CẤP 3 — SECTOR-7</span>
            <span className="dot">●</span>
            <span>DUSTVALE REFUGE: MẤT LIÊN LẠC 14 GIỜ</span>
            <span className="dot">●</span>
            <span>BUNKER-03 MỞ 80 CHỖ TIẾP NHẬN TẠM THỜI</span>
            <span className="dot">●</span>
            <span>KÊNH RADIO 7.2: HOẠT ĐỘNG BÌNH THƯỜNG</span>
            <span className="dot">●</span>
            <span>⚠ BÃO PHÓNG XẠ CẤP 3 — SECTOR-7</span>
            <span className="dot">●</span>
            <span>BUNKER-03 MỞ 80 CHỖ TIẾP NHẬN TẠM THỜI</span>
          </div>
        </div>
      </div>

      <main>
        <section className="hero">
          <div className="hero-overlay" />
          <div className="container hero-grid">
            <div className="hero-copy">
              <p className="eyebrow"><span className="line" /> CỔNG THÔNG TIN CÔNG KHAI // 2189</p>
              <h1>
                <span className="h1-top">NỐI LẠI NHỮNG</span>
                <span className="h1-main">ÁNH SÁNG</span>
                <span className="h1-sub">CÒN SÓT TRONG TRO TÀN</span>
              </h1>
              <p className="hero-lead">
                Ashfall Network kết nối các khu trú ẩn trong Vùng Xám. Theo dõi tình trạng trú ẩn, nhận cảnh báo nguy hiểm,
                và gửi tín hiệu liên lạc khi bạn cần hỗ trợ.
              </p>
              <div className="hero-actions">
                <a className="btn btn-primary" href="#shelters">Xem khu trú ẩn</a>
                <a className="btn btn-ghost" href="#contact">Gửi tín hiệu cầu cứu</a>
              </div>
              <div className="hero-meta">
                <div className="meta-item"><span className="meta-k">MẠNG</span><span className="meta-v">ASHFALL-NET</span></div>
                <div className="meta-item"><span className="meta-k">KHU VỰC</span><span className="meta-v">THE GREY ZONE</span></div>
                <div className="meta-item"><span className="meta-k">TÍN HIỆU</span><span className="meta-v status-live">● ĐANG HOẠT ĐỘNG</span></div>
              </div>
            </div>
            <div className="hero-panel">
              <div className="panel-card">
                <div className="panel-head">
                  <span className="panel-title">BẢNG ĐIỀU PHỐI TRÚ ẨN</span>
                  <span className="panel-id">NET/2189-A</span>
                </div>
                <div className="panel-body">
                  <div className="signal-row">
                    <span>Bunker-03 (Central)</span>
                    <span className="sig ok">ỔN ĐỊNH</span>
                  </div>
                  <div className="signal-row">
                    <span>Haven-07 (North Ridge)</span>
                    <span className="sig ok">ỔN ĐỊNH</span>
                  </div>
                  <div className="signal-row">
                    <span>Iron Hollow (East)</span>
                    <span className="sig warn">CẢNH BÁO</span>
                  </div>
                  <div className="signal-row">
                    <span>Redwatch Station (West)</span>
                    <span className="sig warn">BÃO TRO</span>
                  </div>
                  <div className="signal-row">
                    <span>Dustvale Refuge (Outer)</span>
                    <span className="sig danger">MẤT LIÊN LẠC</span>
                  </div>
                  <div className="panel-divider" />
                  <div className="panel-note">
                    <span className="note-label">KHUYẾN CÁO MỚI NHẤT</span>
                    <p>Không di chuyển vào <strong>Sector-7</strong> trong đêm nay. Sử dụng kênh <strong>7.2</strong> cho liên lạc khẩn cấp.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="stats">
          <div className="container stats-grid">
            {STATS.map((s) => (
              <div className="stat" key={s.label}>
                <div className="stat-value">{s.value}</div>
                <div className="stat-label">{s.label}</div>
              </div>
            ))}
          </div>
        </section>

        <section id="shelters" className="section">
          <div className="container">
            <div className="section-head">
              <div>
                <p className="eyebrow"><span className="line" /> KHU TRÚ ẨN</p>
                <h2>Trạng thái các khu trú ẩn</h2>
              </div>
              <p className="section-desc">Thông tin công khai về tình trạng tiếp nhận, dân số và mức tài nguyên của các khu trú ẩn trong mạng lưới.</p>
            </div>

            <div className="toolbar">
              <div className="search-wrap">
                <span className="search-icon">⌕</span>
                <input
                  className="input"
                  placeholder="Tìm khu trú ẩn (tên, mã, khu vực)..."
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                />
              </div>
              <div className="filters">
                {['TẤT CẢ', 'ỔN ĐỊNH', 'CẢNH BÁO', 'QUÁ TẢI', 'MẤT LIÊN LẠC'].map((f) => (
                  <button key={f} className={`filter-btn ${filter === f ? 'active' : ''}`} onClick={() => setFilter(f)}>
                    {f}
                  </button>
                ))}
              </div>
            </div>

            <div className="program-grid">
              {filteredShelters.map((s) => (
                <article className="program-card" key={s.id}>
                  <div className="program-top">
                    <span className="program-code">{s.id}</span>
                    <StatusBadge status={s.status} />
                  </div>
                  <h3>{s.name}</h3>
                  <p className="program-desc">{s.note}</p>
                  <div className="program-meta">
                    <span><span className="muted">Khu vực:</span> {s.sector}</span>
                    <span><span className="muted">Dân số:</span> {s.population}/{s.capacity}</span>
                  </div>
                  <div className="resource-row">
                    <span className="muted resource-label">Tài nguyên</span>
                    <div className="resource-bar"><div className={`resource-fill ${resourceTone(s.resources)}`} style={{ width: `${s.resources}%` }} /></div>
                    <span className={`resource-val ${resourceTone(s.resources)}`}>{s.resources}%</span>
                  </div>
                </article>
              ))}
              {filteredShelters.length === 0 && (
                <div className="empty">Không tìm thấy khu trú ẩn phù hợp.</div>
              )}
            </div>
          </div>
        </section>

        <section className="section section-dark">
          <div className="container map-grid">
            <div>
              <p className="eyebrow"><span className="line" /> BẢN ĐỒ VÙNG XÁM</p>
              <h2>Khu vực giám sát</h2>
              <p className="section-desc">Sơ đồ khu vực công khai của mạng lưới. Vị trí được làm mờ để bảo vệ an toàn trú ẩn.</p>
              <div className="map-legend">
                <div className="legend-item"><span className="legend-dot ok"></span>Ổn định</div>
                <div className="legend-item"><span className="legend-dot warn"></span>Cảnh báo / Quá tải</div>
                <div className="legend-item"><span className="legend-dot danger"></span>Mất liên lạc / Nguy hiểm</div>
              </div>
              <div className="zone-list">
                <div className="zone-item"><span className="zone-name">Central</span><span className="zone-status ok">An toàn tương đối</span></div>
                <div className="zone-item"><span className="zone-name">North Ridge</span><span className="zone-status ok">Ổn định</span></div>
                <div className="zone-item"><span className="zone-name">Sector-7</span><span className="zone-status danger">Bức xạ cấp 3</span></div>
                <div className="zone-item"><span className="zone-name">Outer Ring</span><span className="zone-status danger">Mất tín hiệu</span></div>
              </div>
            </div>
            <div className="map-card" aria-label="Bản đồ stylized Vùng Xám">
              <svg viewBox="0 0 520 420" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Sơ đồ khu trú ẩn Vùng Xám">
                <defs>
                  <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                    <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#2a2d27" strokeWidth="1"/>
                  </pattern>
                  <radialGradient id="glow" cx="50%" cy="50%" r="50%">
                    <stop offset="0%" stopColor="#c46a2a" stopOpacity="0.25"/>
                    <stop offset="100%" stopColor="#c46a2a" stopOpacity="0"/>
                  </radialGradient>
                </defs>
                <rect width="520" height="420" fill="#111311"/>
                <rect width="520" height="420" fill="url(#grid)"/>
                <path d="M40 300 L120 260 L200 290 L280 240 L360 270 L470 220" fill="none" stroke="#3a3f35" strokeWidth="2"/>
                <path d="M70 120 L160 150 L240 120 L340 160 L430 130" fill="none" stroke="#3a3f35" strokeWidth="2"/>
                <ellipse cx="330" cy="250" rx="90" ry="60" fill="url(#glow)" />
                <ellipse cx="330" cy="250" rx="90" ry="60" fill="none" stroke="#d45a4a" strokeWidth="1" strokeDasharray="6 4" opacity="0.8"/>
                <text x="300" y="255" fill="#d45a4a" fontSize="11" fontFamily="Share Tech Mono, monospace">SECTOR-7</text>
                <circle cx="210" cy="180" r="7" fill="#7fd46a"/>
                <circle cx="210" cy="180" r="14" fill="none" stroke="#7fd46a" strokeWidth="1" opacity="0.5"/>
                <text x="225" y="176" fill="#d6c9a8" fontSize="12" fontFamily="Rajdhani, sans-serif" fontWeight="700">BUNKER-03</text>
                <text x="225" y="192" fill="#a8a59a" fontSize="10" fontFamily="Share Tech Mono, monospace">CENTRAL</text>
                <circle cx="170" cy="110" r="6" fill="#7fd46a"/>
                <text x="182" y="108" fill="#d6c9a8" fontSize="12" fontFamily="Rajdhani, sans-serif" fontWeight="700">HAVEN-07</text>
                <text x="182" y="123" fill="#a8a59a" fontSize="10" fontFamily="Share Tech Mono, monospace">NORTH RIDGE</text>
                <circle cx="390" cy="150" r="6" fill="#e0a458"/>
                <text x="402" y="148" fill="#d6c9a8" fontSize="12" fontFamily="Rajdhani, sans-serif" fontWeight="700">IRON HOLLOW</text>
                <text x="402" y="163" fill="#a8a59a" fontSize="10" fontFamily="Share Tech Mono, monospace">EAST</text>
                <circle cx="280" cy="330" r="6" fill="#e0a458"/>
                <text x="292" y="328" fill="#d6c9a8" fontSize="12" fontFamily="Rajdhani, sans-serif" fontWeight="700">SECTOR-9</text>
                <text x="292" y="343" fill="#a8a59a" fontSize="10" fontFamily="Share Tech Mono, monospace">SOUTH</text>
                <circle cx="100" cy="270" r="6" fill="#e0a458"/>
                <text x="112" y="268" fill="#d6c9a8" fontSize="12" fontFamily="Rajdhani, sans-serif" fontWeight="700">REDWATCH</text>
                <text x="112" y="283" fill="#a8a59a" fontSize="10" fontFamily="Share Tech Mono, monospace">WEST</text>
                <circle cx="420" cy="320" r="6" fill="#d45a4a"/>
                <text x="340" y="360" fill="#d6c9a8" fontSize="12" fontFamily="Rajdhani, sans-serif" fontWeight="700">DUSTVALE</text>
                <text x="340" y="375" fill="#d45a4a" fontSize="10" fontFamily="Share Tech Mono, monospace">NO SIGNAL</text>
                <text x="20" y="400" fill="#666" fontSize="10" fontFamily="Share Tech Mono, monospace">ASHFALL-NET // GREY ZONE MAP // NOT TO SCALE</text>
              </svg>
            </div>
          </div>
        </section>

        <section id="news" className="section">
          <div className="container">
            <div className="section-head">
              <div>
                <p className="eyebrow"><span className="line" /> BẢN TIN VÙNG XÁM</p>
                <h2>Cảnh báo & cập nhật</h2>
              </div>
              <p className="section-desc">Thông tin mới nhất về tình hình khu trú ẩn, tuyến tiếp tế và mức nguy hiểm trong Vùng Xám.</p>
            </div>
            <div className="news-grid">
              {NEWS.map((n) => (
                <article className="news-card" key={n.id}>
                  <div className="news-top">
                    <StatusBadge status={n.tag} />
                    <span className="news-id">{n.id}</span>
                  </div>
                  <div className="news-date">{n.date}</div>
                  <h3>{n.title}</h3>
                  <p>{n.desc}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="guide" className="section">
          <div className="container">
            <div className="section-head">
              <div>
                <p className="eyebrow"><span className="line" /> HƯỚNG DẪN SINH TỒN</p>
                <h2>Thông tin cần biết</h2>
              </div>
              <p className="section-desc">Các nguyên tắc cơ bản giúp giữ an toàn khi di chuyển và liên lạc giữa các khu trú ẩn.</p>
            </div>
            <div className="guide-grid">
              {GUIDES.map((g, i) => (
                <article className="guide-card" key={g.title}>
                  <div className="guide-num">0{i + 1}</div>
                  <h3>{g.title}</h3>
                  <p>{g.text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="contact" className="section section-dark">
          <div className="container contact-grid">
            <div>
              <p className="eyebrow"><span className="line" /> KÊNH LIÊN LẠC</p>
              <h2>Gửi tín hiệu</h2>
              <p className="section-desc">Gửi yêu cầu hỗ trợ, báo tình trạng khu vực, hoặc đăng ký cộng tác với mạng lưới trú ẩn.</p>
              <div className="contact-list">
                <div className="contact-item"><span className="contact-k">ĐIỀU PHỐI</span><span>Bunker-03, Central Grey Zone</span></div>
                <div className="contact-item"><span className="contact-k">RADIO</span><span>Kênh 7.2 / Relay North-01</span></div>
                <div className="contact-item"><span className="contact-k">TÍN HIỆU</span><span>relay@ashfall.network</span></div>
                <div className="contact-item"><span className="contact-k">TRỰC TUYẾN</span><span>24/7 (có thể gián đoạn khi bão phóng xạ)</span></div>
              </div>
            </div>
            <form className="form" onSubmit={onSubmit}>
              <label>
                <span>Họ tên / Mã định danh</span>
                <input className="input" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="VD: Nguyen Van A / GZ-2041" required />
              </label>
              <label>
                <span>Kênh liên lạc (radio/email)</span>
                <input className="input" type="text" value={form.channel} onChange={(e) => setForm({ ...form, channel: e.target.value })} placeholder="VD: radio 7.2 hoặc a.nguyen@ashfall.network" required />
              </label>
              <label>
                <span>Vị trí / Khu vực (nếu có)</span>
                <input className="input" type="text" value={form.location} onChange={(e) => setForm({ ...form, location: e.target.value })} placeholder="VD: Sector-5, gần tuyến Dustway" />
              </label>
              <label>
                <span>Nội dung tín hiệu</span>
                <textarea className="input textarea" rows="5" value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} placeholder="Mô tả tình trạng, số người, nhu cầu hỗ trợ..." required />
              </label>
              <button className="btn btn-primary btn-full" type="submit">Gửi tín hiệu</button>
              {sent && <div className="form-success">Đã ghi nhận tín hiệu. Bộ phận điều phối sẽ phản hồi qua kênh liên lạc bạn cung cấp.</div>}
            </form>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="container footer-inner">
          <div>
            <div className="footer-brand">☢ ASHFALL NETWORK</div>
            <p className="muted">Mạng lưới khu trú ẩn Vùng Xám. Cổng thông tin công khai và kênh liên lạc cộng đồng.</p>
          </div>
          <div className="footer-right">
            <div className="footer-links">
              <a href="#shelters">Khu trú ẩn</a>
              <a href="#news">Bản tin</a>
              <a href="#guide">Hướng dẫn</a>
              <a href="#contact">Liên hệ</a>
            </div>
            <div className="muted footer-copy">© 2189 Ashfall Network. All rights reserved.</div>
          </div>
        </div>
      </footer>
    </div>
  )
}
