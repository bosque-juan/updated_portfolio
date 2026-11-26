import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { site } from '../content.js';

const isEmpty = v => v == null || (Array.isArray(v) ? v.length === 0 : String(v).trim() === '');

/** 値があれば表示、空なら薄い仮表示（hint）を出す */
export function Text({ value, hint, as: Tag = 'span', className = '' }) {
  const empty = isEmpty(value);
  return <Tag className={`${className}${empty ? ' ph' : ''}`.trim()}>{empty ? hint : value}</Tag>;
}

/** 空行で段落に分けて表示 */
export function Paragraphs({ value, hint, className = '' }) {
  if (isEmpty(value)) return <p className={`ph ${className}`}>{hint}</p>;
  return value.split(/\n\s*\n/).map((p, i) => <p key={i} className={className}>{p}</p>);
}

/** タグ一覧（空なら仮のタグを表示） */
export function Tags({ items, hint = 'タグ', count = 3 }) {
  if (isEmpty(items)) {
    return <ul className="tags">{Array.from({ length: count }, (_, i) => <li key={i} className="tag ph">{hint}</li>)}</ul>;
  }
  return <ul className="tags">{items.map(t => <li key={t} className="tag">{t}</li>)}</ul>;
}

/** 画像（空なら比率付きの仮枠） */
export function Media({ src, alt = '', hint = '画像', ratio = '16 / 10', className = '' }) {
  if (isEmpty(src)) {
    return <div className={`media media--ph ${className}`} style={{ aspectRatio: ratio }} aria-hidden="true"><span>{hint}</span></div>;
  }
  return <img className={`media ${className}`} src={src} alt={alt} style={{ aspectRatio: ratio }} loading="lazy" />;
}

/** URL があればリンク、なければ無効表示のボタン */
export function ExternalButton({ href, children, variant = 'primary' }) {
  if (isEmpty(href)) return <span className={`btn btn--${variant} is-disabled`} aria-disabled="true" title="URL未設定">{children}</span>;
  return <a className={`btn btn--${variant}`} href={href} target="_blank" rel="noreferrer">{children}</a>;
}

export function ButtonLink({ to, children, variant = 'primary' }) {
  return <Link className={`btn btn--${variant}`} to={to}>{children}</Link>;
}

/** セクション見出し */
export function SectionHead({ eyebrow, title, lead, action }) {
  return (
    <div className="section-head">
      <div>
        {eyebrow && <p className="eyebrow">{eyebrow}</p>}
        <h2 className="section-title">{title}</h2>
        {lead && <p className="section-lead">{lead}</p>}
      </div>
      {action}
    </div>
  );
}

/** ページごとのタイトル */
export function usePageTitle(title) {
  useEffect(() => {
    const base = site.name || 'Portfolio';
    document.title = title ? `${title} | ${base}` : base;
  }, [title]);
}

export { isEmpty };
