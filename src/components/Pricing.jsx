import { useEffect, useRef } from 'react';
import './Pricing.css';

const plans = [
  {
    name: 'DashUp Starter',
    price: '฿990',
    desc: 'Dashboard ยอดขายและกำไรครบชุด',
    cta: 'เริ่มใช้งาน',
    href: 'https://buy.stripe.com/5kQ28sfqO1Fd2W3bC2dQQ01',
    featured: false,
  },
  {
    name: 'DashUp Pro',
    price: '฿1,990',
    desc: 'วิเคราะห์เชิงลึก + อัปเดตตลอดชีพ',
    cta: 'อัปเกรดเป็น Pro',
    href: '#',
    featured: true,
  },
];

export default function Pricing() {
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
    <section id="pricing" className="pricing-section">
      <div className="section-inner reveal" ref={sectionRef}>
        <div className="section-eyebrow" style={{ textAlign: 'center' }}>ราคา</div>
        <h2 className="section-title" style={{ textAlign: 'center' }}>
          ราคาเรียบง่าย จ่ายครั้งเดียว
        </h2>
        <div className="pricing-grid">
          {plans.map((p, i) => (
            <div
              key={i}
              className={`pricing-card reveal${p.featured ? ' featured' : ''}`}
              ref={el => cardRefs.current[i] = el}
            >
              <div className="plan-name">{p.name}</div>
              <div className="plan-price">{p.price}</div>
              <div className="plan-desc">{p.desc}</div>
              <hr className="plan-divider" />
              <a
                href={p.href}
                target={p.href !== '#' ? '_blank' : undefined}
                rel={p.href !== '#' ? 'noopener noreferrer' : undefined}
                className={p.featured ? 'btn-primary' : 'btn-outline'}
                style={{ display: 'block', textAlign: 'center' }}
              >
                {p.cta}
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
