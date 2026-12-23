import { useMemo, useState } from 'react'

const NEWS = [
  {
    id: 'N-2189-041',
    tag: 'RADIATION ALERT',
    tone: 'danger',
    date: '23.12.2189',
    title: 'Bão phóng xạ cấp 3 tại khu Sector-7',
    desc: 'Toàn bộ học viên hoãn di chuyển ngoài khu trú ẩn Bunker-03 từ 18:00 đến 06:00. Các lớp truyền tin vô tuyến chuyển sang mô phỏng trong hầm.',
  },
  {
    id: 'N-2189-039',
    tag: 'ADMISSION',
    tone: 'ok',
    date: '21.12.2189',
    title: 'Mở tuyển sinh Khóa Sinh Tồn K-12',
    desc: 'Đợt tuyển sinh mới cho 4 mô-đun: Sinh tồn học, Cơ khí phế liệu, Y thuật dã chiến, Truyền tin vô tuyến. Ưu tiên người có kỹ năng sửa chữa cơ bản.',
  },
  {
    id: 'N-2189-037',
    tag: 'NOTICE',
    tone: 'warn',
    date: '18.12.2189',
    title: 'Bảo trì hệ thống lọc nước Khu A',
    desc: 'Lịch thực hành mô-đun Lọc nước & Môi trường điều chỉnh sang sáng thứ Hai. Học viên kiểm tra bảng ca trực tại Portal.',
  },
]

const PROGRAMS = [
  { code: 'SV-101', name: 'Sinh tồn học cơ bản', credits: 3, seats: '24/30', status: 'OPEN', desc: 'Kỹ năng sinh tồn, định hướng địa hình, đọc bản đồ phế thổ, quản lý khẩu phần.' },
  { code: 'ME-210', name: 'Cơ khí phế liệu', credits: 4, seats: '18/20', status: 'OPEN', desc: 'Tháo lắp, phục hồi máy phát, chế tạo công cụ từ linh kiện thu hồi.' },
  { code: 'MD-220', name: 'Y thuật dã chiến', credits: 4, seats: '20/20', status: 'FULL', desc: 'Sơ cứu chấn thương, xử lý nhiễm xạ mức thấp, vận hành trạm y tế trú ẩn.' },
  { code: 'COM-205', name: 'Truyền tin vô tuyến', credits: 3, seats: '15/25', status: 'OPEN', desc: 'Mã hóa tín hiệu, vận hành trạm radio, duy trì liên lạc liên khu trú ẩn.' },
  { code: 'RC-230', name: 'Bản đồ & Trinh sát', credits: 3, seats: '0/18', status: 'LOCKED', desc: 'Trinh sát an toàn, đánh dấu vùng nguy hiểm, lập tuyến di chuyển cho đoàn tiếp tế.' },
  { code: 'EN-140', name: 'Lọc nước & Môi trường', credits: 2, seats: '12/20', status: 'OPEN', desc: 'Xử lý nước nhiễm bẩn, giám sát chất lượng không khí, thiết lập điểm lọc lưu động.' },
]

const STATS = [
  { value: '2,189', label: 'Học viên đang hoạt động' },
  { value: '06', label: 'Khu trú ẩn liên kết' },
  { value: '24', label: 'Mô-đun huấn luyện' },
  { value: '98%', label: 'Tỷ lệ vận hành khu trú ẩn' },
]

function StatusBadge({ status }) {
  const map = {
    OPEN: 'badge badge-ok',
    FULL: 'badge badge-warn',
    LOCKED: 'badge badge-muted',
    'RADIATION ALERT': 'badge badge-danger',
    ADMISSION: 'badge badge-ok',
    NOTICE: 'badge badge-warn',
  }
  return <span className={map[status] || 'badge'}>{status}</span>
}

export default function App() {
  const [query, setQuery] = useState('')
  const [filter, setFilter] = useState('ALL')
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [sent, setSent] = useState(false)

  const filteredPrograms = useMemo(() => {
    return PROGRAMS.filter((p) => {
      const matchQuery = (p.name + p.code + p.desc).toLowerCase().includes(query.toLowerCase())
      const matchFilter = filter === 'ALL' ? true : p.status === filter
      return matchQuery && matchFilter
    })
  }, [query, filter])

  const onSubmit = (e) => {
    e.preventDefault()
    if (!form.name || !form.email || !form.message) return
    setSent(true)
    setForm({ name: '', email: '', message: '' })
    setTimeout(() => setSent(false), 4000)
  }

  return (
    <div className="app">
      <div className="noise" aria-hidden="true" />
      <header className="topbar">
        <div className="container topbar-inner">
          <div className="brand-mark">
            <span className="brand-icon">☢</span>
            <div>
              <div className="brand-name">ASHFALL INSTITUTE</div>
              <div className="brand-sub">HỌC VIỆN TRO TÀN // GREY ZONE EDUCATION NODE</div>
            </div>
          </div>
          <nav className="nav">
            <a href="#news">Bản tin</a>
            <a href="#programs">Đào tạo</a>
            <a href="#about">Giới thiệu</a>
            <a href="#contact" className="nav-cta">Liên hệ</a>
          </nav>
        </div>
      </header>

      <div className="ticker">
        <div className="ticker-label">LIVE FEED</div>
        <div className="ticker-track">
          <div className="ticker-content">
            <span>⚠ CẢNH BÁO BỨC XẠ SECTOR-7 — MỨC 3</span>
            <span className="dot">●</span>
            <span>TUYỂN SINH KHÓA SINH TỒN K-12 ĐANG MỞ</span>
            <span className="dot">●</span>
            <span>HỆ THỐNG LỌC NƯỚC KHU A: BẢO TRÌ 06:00-12:00</span>
            <span className="dot">●</span>
            <span>LIÊN LẠC VÔ TUYẾN KÊNH 7.2: HOẠT ĐỘNG BÌNH THƯỜNG</span>
            <span className="dot">●</span>
            <span>⚠ CẢNH BÁO BỨC XẠ SECTOR-7 — MỨC 3</span>
            <span className="dot">●</span>
            <span>TUYỂN SINH KHÓA SINH TỒN K-12 ĐANG MỞ</span>
          </div>
        </div>
      </div>

      <main>
        <section className="hero">
          <div className="hero-overlay" />
          <div className="container hero-grid">
            <div className="hero-copy">
              <p className="eyebrow"><span className="line" /> PUBLIC TERMINAL // YEAR 2189</p>
              <h1>
                <span className="h1-top">KIẾN THỨC LÀ</span>
                <span className="h1-main">NGUỒN SÁNG</span>
                <span className="h1-sub">CUỐI CÙNG TRONG TRO TÀN</span>
              </h1>
              <p className="hero-lead">
                ASHFALL INSTITUTE đào tạo nhân lực giữ cho các khu trú ẩn ở Vùng Xám tiếp tục vận hành.
                Từ y thuật dã chiến đến truyền tin vô tuyến — mỗi kỹ năng là một ngày sinh tồn.
              </p>
              <div className="hero-actions">
                <a className="btn btn-primary" href="#programs">Xem mô-đun đào tạo</a>
                <a className="btn btn-ghost" href="#news">Bản tin mới nhất</a>
              </div>
              <div className="hero-meta">
                <div className="meta-item"><span className="meta-k">NODE</span><span className="meta-v">ASHFALL-01</span></div>
                <div className="meta-item"><span className="meta-k">ZONE</span><span className="meta-v">THE GREY ZONE</span></div>
                <div className="meta-item"><span className="meta-k">STATUS</span><span className="meta-v status-live">● OPERATIONAL</span></div>
              </div>
            </div>
            <div className="hero-panel">
              <div className="panel-card">
                <div className="panel-head">
                  <span className="panel-title">BẢNG ĐIỀU PHỐI TRÚ ẨN</span>
                  <span className="panel-id">SYS/2189-A</span>
                </div>
                <div className="panel-body">
                  <div className="signal-row">
                    <span>Bunker-01 (North)</span>
                    <span className="sig ok">ONLINE</span>
                  </div>
                  <div className="signal-row">
                    <span>Bunker-03 (Central)</span>
                    <span className="sig ok">ONLINE</span>
                  </div>
                  <div className="signal-row">
                    <span>Sector-7 (Outer)</span>
                    <span className="sig danger">RADIATION</span>
                  </div>
                  <div className="signal-row">
                    <span>Radio Relay Kênh 7.2</span>
                    <span className="sig ok">STABLE</span>
                  </div>
                  <div className="signal-row">
                    <span>Water Plant Khu A</span>
                    <span className="sig warn">MAINT.</span>
                  </div>
                  <div className="panel-divider" />
                  <div className="panel-note">
                    <span className="note-label">THÔNG BÁO TIẾP THEO</span>
                    <p>Khai giảng K-12: <strong>05.01.2190</strong> — Địa điểm: Bunker-03, Hall C.</p>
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

        <section id="news" className="section">
          <div className="container">
            <div className="section-head">
              <div>
                <p className="eyebrow"><span className="line" /> BẢN TIN VÙNG XÁM</p>
                <h2>Thông báo &amp; Cảnh báo</h2>
              </div>
              <p className="section-desc">Cập nhật tình hình khu trú ẩn, lịch học và cảnh báo an toàn.</p>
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

        <section id="programs" className="section section-dark">
          <div className="container">
            <div className="section-head">
              <div>
                <p className="eyebrow"><span className="line" /> ĐÀO TẠO</p>
                <h2>Mô-đun huấn luyện</h2>
              </div>
              <p className="section-desc">Chương trình đào tạo thiết yếu cho vận hành và sinh tồn tại Vùng Xám.</p>
            </div>

            <div className="toolbar">
              <div className="search-wrap">
                <span className="search-icon">⌕</span>
                <input
                  className="input"
                  placeholder="Tìm mô-đun (tên, mã, mô tả)..."
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                />
              </div>
              <div className="filters">
                {['ALL', 'OPEN', 'FULL', 'LOCKED'].map((f) => (
                  <button key={f} className={`filter-btn ${filter === f ? 'active' : ''}`} onClick={() => setFilter(f)}>
                    {f === 'ALL' ? 'Tất cả' : f}
                  </button>
                ))}
              </div>
            </div>

            <div className="program-grid">
              {filteredPrograms.map((p) => (
                <article className="program-card" key={p.code}>
                  <div className="program-top">
                    <span className="program-code">{p.code}</span>
                    <StatusBadge status={p.status} />
                  </div>
                  <h3>{p.name}</h3>
                  <p className="program-desc">{p.desc}</p>
                  <div className="program-meta">
                    <span><span className="muted">Tín chỉ:</span> {p.credits}</span>
                    <span><span className="muted">Sĩ số:</span> {p.seats}</span>
                  </div>
                </article>
              ))}
              {filteredPrograms.length === 0 && (
                <div className="empty">Không tìm thấy mô-đun phù hợp.</div>
              )}
            </div>
          </div>
        </section>

        <section id="about" className="section">
          <div className="container about-grid">
            <div>
              <p className="eyebrow"><span className="line" /> GIỚI THIỆU</p>
              <h2>Học viện được xây cho ngày mai</h2>
              <p className="about-text">
                Sau Đại Sụp Đổ, ASHFALL INSTITUTE được thành lập để bảo toàn và truyền lại tri thức thiết yếu.
                Chúng tôi vận hành như một học viện thực dụng: học để sửa, để chữa, để giữ liên lạc, và để sống.
              </p>
              <p className="about-text">
                Mỗi học viên được gán vào một khu trú ẩn, tham gia mô-đun huấn luyện theo năng lực và nhu cầu của Vùng Xám.
                Hệ thống cổng thông tin này là điểm tiếp nhận công khai cho bản tin, tuyển sinh và điều phối đào tạo.
              </p>
              <div className="about-points">
                <div className="point"><span className="point-mark">01</span><div><strong>Thực chiến</strong><p>Học trong bối cảnh mô phỏng trú ẩn và địa hình phế thổ.</p></div></div>
                <div className="point"><span className="point-mark">02</span><div><strong>Liên khu</strong><p>Kết nối 06 khu trú ẩn thông qua mạng lưới radio và relay.</p></div></div>
                <div className="point"><span className="point-mark">03</span><div><strong>Nhân lực thiết yếu</strong><p>Ưu tiên kỹ năng giữ sự sống: y tế, cơ khí, liên lạc, môi trường.</p></div></div>
              </div>
            </div>
            <div className="about-card">
              <div className="about-card-inner">
                <div className="about-card-label">TRÍCH LỆNH THÀNH LẬP</div>
                <blockquote>
                  "Khi thành phố sụp đổ, tri thức không được phép chôn cùng tro tàn.
                  Ai giữ được kiến thức, người đó giữ được ngày mai."
                </blockquote>
                <div className="about-card-foot">
                  <span>— Hội đồng Vùng Xám</span>
                  <span className="muted">2189 / Điều lệnh 01</span>
                </div>
                <div className="stamp">ASHFALL<br/>CERTIFIED</div>
              </div>
            </div>
          </div>
        </section>

        <section id="contact" className="section section-dark">
          <div className="container contact-grid">
            <div>
              <p className="eyebrow"><span className="line" /> LIÊN HỆ</p>
              <h2>Kết nối với Học viện</h2>
              <p className="section-desc">Gửi yêu cầu tuyển sinh, hỗ trợ kỹ thuật hoặc phối hợp liên khu trú ẩn.</p>
              <div className="contact-list">
                <div className="contact-item"><span className="contact-k">TRỤ SỞ</span><span>Bunker-03, Central Grey Zone</span></div>
                <div className="contact-item"><span className="contact-k">RADIO</span><span>Kênh 7.2 / Relay North-01</span></div>
                <div className="contact-item"><span className="contact-k">TÍN HIỆU</span><span>public@ashfall.local</span></div>
                <div className="contact-item"><span className="contact-k">GIỜ TRỰC</span><span>06:00 - 20:00 (tạm ngưng khi bão phóng xạ)</span></div>
              </div>
            </div>
            <form className="form" onSubmit={onSubmit}>
              <label>
                <span>Họ tên / Mã cư dân</span>
                <input className="input" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="VD: Nguyen Van A / CZ-2041" required />
              </label>
              <label>
                <span>Kênh liên lạc (email/radio id)</span>
                <input className="input" type="text" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="VD: a.nguyen@ashfall.local" required />
              </label>
              <label>
                <span>Nội dung</span>
                <textarea className="input textarea" rows="5" value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} placeholder="Mô tả yêu cầu của bạn..." required />
              </label>
              <button className="btn btn-primary btn-full" type="submit">Gửi tín hiệu</button>
              {sent && <div className="form-success">Đã ghi nhận tín hiệu. Bộ phận điều phối sẽ phản hồi qua kênh đã cung cấp. (Demo local)</div>}
            </form>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="container footer-inner">
          <div>
            <div className="footer-brand">☢ ASHFALL INSTITUTE</div>
            <p className="muted">Học viện Tro Tàn — Vùng Xám. Public terminal cho thông tin và tuyển sinh.</p>
          </div>
          <div className="footer-right">
            <div className="footer-links">
              <a href="#news">Bản tin</a>
              <a href="#programs">Đào tạo</a>
              <a href="#about">Giới thiệu</a>
              <a href="#contact">Liên hệ</a>
            </div>
            <div className="muted footer-copy">© 2189 Ashfall Institute. Phase 1 / www (mock data).</div>
          </div>
        </div>
      </footer>
    </div>
  )
}
