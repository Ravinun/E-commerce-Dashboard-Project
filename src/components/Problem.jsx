import { useEffect, useRef } from 'react';
import './Problem.css';

const pains = [
  {
    num: '01',
    title: 'ยอดขายกระจายอยู่ทุกแพลตฟอร์ม',
    desc: 'ข้อมูลต่างกัน รายงานต่างกัน ไม่มีภาพรวมของธุรกิจที่ชัดเจนจริงๆ',
  },
  {
    num: '02',
    title: 'รายได้ดูดี แต่ไม่รู้กำไรจริง',
    desc: 'โฆษณา ส่วนลด ค่าคอมมิชชั่น — คุณไม่รู้ว่าได้กำไรจริงเท่าไหร่',
  },
  {
    num: '03',
    title: 'ทำโปรโมชั่นแต่ไม่รู้ผลลัพธ์',
    desc: 'จัดแคมเปญ 3.3, 4.4, 5.5 — แต่แคมเปญไหนทำเงินได้จริง?',
  },
];

export default function Problem() {
  const refs = useRef([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach(e => e.isIntersecting && e.target.classList.add('visible')),
      { threshold: 0.1 }
    );
    refs.current.forEach(el => el && observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <section id="problem" className="problem">
      <div className="section-inner">
        <div className="section-eyebrow">ปัญหา</div>
        <h2 className="section-title problem__title">
          การขายออนไลน์<br />ไม่ควรรู้สึกสับสนขนาดนี้
        </h2>
        <div className="pain-grid">
          {pains.map((p, i) => (
            <div
              key={i}
              className="pain-card reveal"
              ref={el => refs.current[i] = el}
            >
              <div className="pain-num">{p.num}</div>
              <div className="pain-title">{p.title}</div>
              <div className="pain-desc">{p.desc}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
