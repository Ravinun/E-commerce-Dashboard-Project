import { useEffect, useRef } from 'react';
import './Integrations.css';

export default function Integrations() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach(e => e.isIntersecting && e.target.classList.add('visible')),
      { threshold: 0.1 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="integrations" className="integrations-section">
      <div className="section-inner reveal" ref={sectionRef} style={{ textAlign: 'center' }}>
        <div className="section-eyebrow">รองรับ</div>
        <h2 className="section-title" style={{ marginBottom: '1rem' }}>
          ทำงานร่วมกับแพลตฟอร์มที่คุณใช้อยู่แล้ว
        </h2>
        <p className="integrations__sub">
          Export จาก Shopee, Lazada, TikTok Shop แล้วอัปโหลดได้ทันที
        </p>
        <div className="platform-pills">
          <div className="pill pill-shopee">🛍️ Shopee</div>
          <div className="pill pill-lazada">🛒 Lazada</div>
          <div className="pill pill-tiktok">🎵 TikTok Shop</div>
        </div>
        <div className="integrations-micro">ไม่ต้องเชื่อมต่อ API · แค่ Export และอัปโหลด</div>
      </div>
    </section>
  );
}
