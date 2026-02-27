import { useEffect, useRef } from 'react';
import './Features.css';

const featItems = [
  { num: '01', title: 'อัปโหลดข้อมูลได้ง่าย', desc: 'อัปโหลดไฟล์ CSV หรือ Excel ไม่ต้องจัดรูปแบบใดๆ ระบบจัดการให้อัตโนมัติ' },
  { num: '02', title: 'จับคู่ชื่อสินค้า (Master Mapping)', desc: 'มาตรฐานชื่อ SKU ข้ามแพลตฟอร์ม ทำให้รายงานสะอาดและสม่ำเสมอ' },
  { num: '03', title: 'แยกย่อยต้นทุนทุกรายการ', desc: 'เข้าใจ COGS, ค่าโฆษณา, ค่าแพลตฟอร์ม และ Net Margin ได้อย่างละเอียด' },
  { num: '04', title: 'สรุป Executive Report ในหน้าเดียว', desc: 'ออกแบบมาสำหรับเจ้าของธุรกิจที่ต้องการความชัดเจน ไม่ใช่ความซับซ้อน' },
];

export default function Features() {
  const sectionRef = useRef(null);
  const itemRefs = useRef([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach(e => e.isIntersecting && e.target.classList.add('visible')),
      { threshold: 0.1 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    itemRefs.current.forEach(el => el && observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <section id="features" className="features-section">
      <div className="section-inner reveal" ref={sectionRef}>
        <div className="section-eyebrow">ฟีเจอร์</div>
        <h2 className="section-title">
          ครบทุกอย่างที่ต้องการ<br />ในการจัดการที่ชาญฉลาดขึ้น
        </h2>
        <div className="feat-list">
          {featItems.map((f, i) => (
            <div
              key={i}
              className="feat-item reveal"
              ref={el => itemRefs.current[i] = el}
            >
              <div className="feat-num">{f.num}</div>
              <div className="feat-body">
                <h3>{f.title}</h3>
                <p>{f.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
