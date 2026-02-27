import { useEffect, useRef } from 'react';
import './Solution.css';

const featureCards = [
  { icon: '📊', title: 'ภาพรวมยอดขาย', desc: 'ติดตามรายได้ คำสั่งซื้อ AOV และเทรนด์ได้ในมุมมองเดียว' },
  { icon: '💰', title: 'ติดตามกำไรที่แท้จริง', desc: 'เห็นกำไรสุทธิหลังหักโฆษณา ส่วนลด และค่าคอมมิชชั่นแพลตฟอร์ม' },
  { icon: '⚖️', title: 'เปรียบเทียบช่องทาง', desc: 'เทียบ Shopee, Lazada และ TikTok แบบ side-by-side ได้เลย' },
  { icon: '🎯', title: 'วิเคราะห์โปรโมชั่น', desc: 'วัดผลว่าแคมเปญไหนส่งผลต่อรายได้และ Margin จริงๆ' },
];

export default function Solution() {
  const sectionRef = useRef(null);
  const cardRefs = useRef([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach(e => e.isIntersecting && e.target.classList.add('visible')),
      { threshold: 0.1 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    cardRefs.current.forEach(el => el && observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <section id="solution" className="solution">
      <div className="section-inner reveal" ref={sectionRef}>
        <div className="section-eyebrow">วิธีแก้ปัญหา</div>
        <h2 className="section-title">
          ธุรกิจของคุณ ชัดเจน เรียบง่าย<br />ในแดชบอร์ดเดียว
        </h2>
        <p className="solution__sub">
          DashUp แปลงไฟล์ข้อมูลที่รกรุงรังจากแต่ละแพลตฟอร์มให้กลายเป็นข้อมูลเชิงลึกที่ดูได้ทันที
        </p>
        <div className="feature-grid">
          {featureCards.map((f, i) => (
            <div
              key={i}
              className="feature-card reveal"
              ref={el => cardRefs.current[i] = el}
            >
              <div className="feature-icon">{f.icon}</div>
              <div className="feature-title">{f.title}</div>
              <div className="feature-desc">{f.desc}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
