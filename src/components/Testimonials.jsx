import { useEffect, useRef } from 'react';
import './Testimonials.css';

const testis = [
  { quote: 'ก่อนใช้ DashUp ฉันติดตามแค่ยอดขาย ตอนนี้เข้าใจกำไรที่แท้จริงแล้ว', attr: 'ผู้ขาย Beauty – Shopee' },
  { quote: 'การเปรียบเทียบโปรโมชั่นเปลี่ยนวิธีที่ฉันรันแคมเปญไปเลย', attr: 'เจ้าของแบรนด์แฟชั่น' },
  { quote: 'รู้สึกเหมือนมีนักวิเคราะห์ธุรกิจอยู่ใน Spreadsheet เลย', attr: 'ผู้ขาย TikTok Shop' },
];

export default function Testimonials() {
  const cardRefs = useRef([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach(e => e.isIntersecting && e.target.classList.add('visible')),
      { threshold: 0.1 }
    );
    cardRefs.current.forEach(el => el && observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <section id="testimonials" className="testimonials-section">
      <div className="section-inner">
        <div className="section-eyebrow">รีวิวจากผู้ใช้</div>
        <h2 className="section-title testi__title">
          ผู้ขายออนไลน์กำลังโตอย่างชาญฉลาดขึ้น<br />ด้วย DashUp
        </h2>
        <div className="testi-grid">
          {testis.map((t, i) => (
            <div
              key={i}
              className="testi-card reveal"
              ref={el => cardRefs.current[i] = el}
            >
              <p className="testi-quote">{t.quote}</p>
              <div className="testi-attr">{t.attr}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
