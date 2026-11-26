import { useEffect, useState } from 'react';
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom';
import { site, socials } from '../content.js';
import { Text, isEmpty } from './ui.jsx';

const NAV = [
  { to: '/projects', label: 'プロジェクト' },
  { to: '/about', label: '経歴' },
  { to: '/writing', label: '発信' },
  ...(site.showServices ? [{ to: '/services', label: 'サービス' }] : []),
  { to: '/contact', label: 'お問い合わせ' },
];

function readTheme() {
  try { return localStorage.getItem('theme'); } catch { return null; }
}

export default function Layout() {
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);
  const [theme, setTheme] = useState(() => readTheme() || 'dark');

  // ページ移動時に先頭へ戻し、メニューを閉じる
  useEffect(() => { window.scrollTo(0, 0); setOpen(false); }, [pathname]);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    try { localStorage.setItem('theme', theme); } catch { /* 保存できない環境では無視 */ }
  }, [theme]);

  return (
    <>
      <a className="skip" href="#main">本文へスキップ</a>
      <header className="header">
        <div className="container header__inner">
          <Link to="/" className="logo">
            <Text value={site.nameEn || site.name} hint="LOGO" />
          </Link>
          <nav className={`nav${open ? ' is-open' : ''}`} aria-label="メイン">
            {NAV.map(n => <NavLink key={n.to} to={n.to} className="nav__link">{n.label}</NavLink>)}
          </nav>
          <div className="header__actions">
            <button type="button" className="icon-btn" onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
              aria-label={theme === 'dark' ? 'ライトモードに切り替え' : 'ダークモードに切り替え'}>
              {theme === 'dark' ? '☀' : '☾'}
            </button>
            <button type="button" className="icon-btn menu-btn" onClick={() => setOpen(!open)} aria-expanded={open} aria-label="メニュー">
              {open ? '✕' : '☰'}
            </button>
          </div>
        </div>
      </header>

      <main id="main"><Outlet /></main>

      <footer className="footer">
        <div className="container footer__inner">
          <div>
            <p className="logo"><Text value={site.nameEn || site.name} hint="LOGO" /></p>
            <Text as="p" className="muted small" value={site.role} hint="肩書き" />
          </div>
          <nav className="footer__nav" aria-label="フッター">
            {NAV.map(n => <Link key={n.to} to={n.to}>{n.label}</Link>)}
          </nav>
          <ul className="footer__social">
            {socials.map(s => (
              <li key={s.label}>
                {isEmpty(s.url) ? <span className="ph">{s.label}</span> : <a href={s.url} target="_blank" rel="noreferrer">{s.label}</a>}
              </li>
            ))}
          </ul>
        </div>
        <div className="container footer__bottom small muted">
          © {new Date().getFullYear()} <Text value={site.name} hint="名前" />
        </div>
      </footer>
    </>
  );
}
