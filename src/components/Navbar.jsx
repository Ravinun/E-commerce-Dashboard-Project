import { useState } from 'react';
import './Navbar.css';

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="navbar">
      <div className="logo">Dash<span>Up</span></div>

      <ul className="nav-links">
        <li><a href="#problem">ปัญหา</a></li>
        <li><a href="#solution">วิธีแก้</a></li>
        <li><a href="#features">ฟีเจอร์</a></li>
        <li><a href="#pricing">ราคา</a></li>
      </ul>

      <a href="#pricing" className="nav-cta">เริ่มใช้งาน</a>

      <button
        className="nav-hamburger"
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label="เปิดเมนู"
      >
        <span /><span /><span />
      </button>

      {menuOpen && (
        <div className="nav-mobile">
          <a href="#problem" onClick={() => setMenuOpen(false)}>ปัญหา</a>
          <a href="#solution" onClick={() => setMenuOpen(false)}>วิธีแก้</a>
          <a href="#features" onClick={() => setMenuOpen(false)}>ฟีเจอร์</a>
          <a href="#pricing" onClick={() => setMenuOpen(false)}>ราคา</a>
          <a href="#pricing" className="nav-cta nav-cta--mobile" onClick={() => setMenuOpen(false)}>เริ่มใช้งาน</a>
        </div>
      )}
    </nav>
  );
}
