import './Hero.css';

export default function Hero() {
  return (
    <section id="hero" className="hero">
      <div className="eyebrow-hero">สร้างมาเพื่อผู้ขายออนไลน์</div>

      <h1>
        เห็นภาพรวมธุรกิจทั้งหมด<br />
        <em>ในหน้าเดียว</em>
      </h1>

      <p className="hero-sub">
        อัปโหลดข้อมูลจาก Shopee, Lazada หรือ TikTok Shop — DashUp จะแปลงทุกอย่างให้เป็นตัวเลขยอดขาย กำไร และประสิทธิภาพที่เข้าใจได้ทันที
      </p>

      <div className="hero-ctas">
        <a href="#pricing" className="btn-primary">รับ Template ฟรี</a>
        <a href="#solution" className="btn-outline">ดูตัวอย่าง</a>
      </div>

      <p className="hero-micro">
        ไม่ต้องมีทักษะด้านเทคนิค · รองรับ Shopee, Lazada และ TikTok Shop
      </p>

      {/* Dashboard Mockup */}
      <div className="hero-mockup">
        <div className="mockup-frame">
          {/* Title bar */}
          <div className="mockup-bar">
            <div className="dot dot-r" />
            <div className="dot dot-y" />
            <div className="dot dot-g" />
          </div>

          {/* Main content grid */}
          <div className="mockup-content">
            {/* KPI Cards */}
            <div className="kpi-card">
              <div className="kpi-label">ยอดขายรวม (GMV)</div>
              <div className="kpi-val">฿2.4M</div>
              <div className="kpi-delta">▲ +18.3% จากเดือนที่แล้ว</div>
            </div>
            <div className="kpi-card">
              <div className="kpi-label">คำสั่งซื้อ</div>
              <div className="kpi-val">3,812</div>
              <div className="kpi-delta">▲ +12.1%</div>
            </div>
            <div className="kpi-card">
              <div className="kpi-label">กำไรสุทธิ</div>
              <div className="kpi-val">฿480K</div>
              <div className="kpi-delta kpi-delta--accent">Margin 20%</div>
            </div>

            {/* Chart */}
            <div className="chart-card">
              <div className="kpi-label">เปรียบเทียบช่องทาง</div>
              <div className="bars">
                <div className="bar bar-shopee" style={{ height: '85%' }} />
                <div className="bar bar-lazada" style={{ height: '50%' }} />
                <div className="bar bar-tiktok" style={{ height: '70%' }} />
                <div className="bar bar-shopee" style={{ height: '90%' }} />
                <div className="bar bar-lazada" style={{ height: '45%' }} />
                <div className="bar bar-tiktok" style={{ height: '80%' }} />
              </div>
              <div className="chart-leg">
                <span><span className="leg-dot" style={{ background: '#ff4f00' }} />Shopee</span>
                <span><span className="leg-dot" style={{ background: '#0f146d' }} />Lazada</span>
                <span><span className="leg-dot" style={{ background: '#00c896' }} />TikTok</span>
              </div>
            </div>

            {/* Second row */}
            <div className="second-row">
              <div className="promo-card">
                <div className="promo-title">PROMOTION PERFORMANCE</div>
                <div className="promo-rows">
                  <div className="promo-row"><span>D-Day 3.3</span><span>+24% ROI</span></div>
                  <div className="promo-row"><span>Payday Sale</span><span>+31% ROI</span></div>
                  <div className="promo-row"><span>Mid Month</span><span>+17% ROI</span></div>
                </div>
              </div>
              <div className="kpi-card">
                <div className="kpi-label">AOV เฉลี่ย</div>
                <div className="kpi-val">฿630</div>
                <div className="kpi-delta">▲ +5.4%</div>
              </div>
              <div className="profit-card">
                <div className="kpi-label kpi-label--white">ค่าคอมมิชชั่น</div>
                <div className="kpi-val kpi-val--white">฿188K</div>
                <div className="kpi-delta kpi-delta--dim">7.8% ของยอดขาย</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
