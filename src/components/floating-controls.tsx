'use client';
import { useEffect, useState } from 'react';
import { Icon } from './icon';

export function FloatingControls() {
  const [open, setOpen] = useState(false);
  const [dark, setDark] = useState(false);
  useEffect(() => { setDark(document.documentElement.dataset.theme === 'dark'); }, []);
  const toggleTheme = () => {
    const theme = dark ? 'light' : 'dark';
    document.documentElement.dataset.theme = theme;
    setDark(!dark);
    try { localStorage.setItem('sohyeon-theme', theme); } catch {}
  };
  return (
    <div className="floating-controls">
      <div className={open ? 'floating-panel open' : 'floating-panel'} id="floating-panel" aria-hidden={!open}>
        <button type="button" className="floating-chip" tabIndex={open ? 0 : -1} onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} title="맨 위로" aria-label="맨 위로"><Icon name="arrowUp" size={18} /></button>
        <button type="button" className="floating-chip" tabIndex={open ? 0 : -1} onClick={toggleTheme} title={dark ? '라이트 모드' : '다크 모드'} aria-label={dark ? '라이트 모드로 전환' : '다크 모드로 전환'}><Icon name={dark ? 'sun' : 'moon'} size={18} /></button>
      </div>
      <button type="button" className="floating-primary" aria-expanded={open} aria-controls="floating-panel" aria-label={open ? '설정 닫기' : '설정 열기'} title="설정" onClick={() => setOpen(!open)}><Icon name={open ? 'close' : 'sliders'} size={20} /></button>
    </div>
  );
}
