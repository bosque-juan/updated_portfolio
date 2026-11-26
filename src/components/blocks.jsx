import { Link } from 'react-router-dom';
import { Text, Tags, Media, isEmpty } from './ui.jsx';

/** プロジェクトのカード */
export function ProjectCard({ p, index }) {
  return (
    <Link to={`/projects/${p.slug}`} className="card project-card">
      <Media src={p.image} alt={p.title} hint={`プロジェクト画像 ${index + 1}`} />
      <div className="card__body">
        <p className="small muted"><Text value={p.period} hint="期間" /> · <Text value={p.role} hint="担当" /></p>
        <Text as="h3" className="card__title" value={p.title} hint={`プロジェクト名 ${index + 1}`} />
        <Text as="p" className="muted" value={p.summary} hint="1〜2文の概要" />
        <Tags items={p.tech} hint="技術" />
      </div>
    </Link>
  );
}

/** 専門領域のグリッド */
export function SkillGrid({ skills }) {
  return (
    <div className="grid grid--4">
      {skills.map((s, i) => (
        <div key={i} className="card card--pad">
          <Text as="h3" className="card__title" value={s.area} hint={`専門領域 ${i + 1}`} />
          <Text as="p" className="muted small" value={s.description} hint="この領域でできること" />
          <Tags items={s.items} hint="技術" count={4} />
        </div>
      ))}
    </div>
  );
}

/** 経歴のタイムライン */
export function Timeline({ items, limit }) {
  const list = limit ? items.slice(0, limit) : items;
  return (
    <ol className="timeline">
      {list.map((t, i) => (
        <li key={i} className="timeline__item">
          <Text as="p" className="timeline__period small" value={t.period} hint="期間" />
          <div>
            <h3 className="card__title">
              <Text value={t.title} hint="役職" /> <span className="muted">— <Text value={t.org} hint="会社・組織" /></span>
            </h3>
            <Text as="p" className="muted" value={t.description} hint="担当したこと・成果" />
          </div>
        </li>
      ))}
    </ol>
  );
}

/** 発信の一覧 */
export function PostList({ posts }) {
  return (
    <ul className="post-list">
      {posts.map((p, i) => {
        const inner = (
          <>
            <p className="small muted"><Text value={p.type} hint="種類" /> · <Text value={p.date} hint="日付" /></p>
            <Text as="h3" className="card__title" value={p.title} hint={`タイトル ${i + 1}`} />
            <Text as="p" className="muted" value={p.excerpt} hint="概要" />
          </>
        );
        // 外部URLがあれば外部へ、本文があればサイト内のページへ
        return (
          <li key={p.slug}>
            {!isEmpty(p.url) && isEmpty(p.body)
              ? <a className="post-item" href={p.url} target="_blank" rel="noreferrer">{inner}</a>
              : <Link className="post-item" to={`/writing/${p.slug}`}>{inner}</Link>}
          </li>
        );
      })}
    </ul>
  );
}

/** ページ上部の見出し */
export function PageHeader({ eyebrow, title, lead }) {
  return (
    <section className="page-header">
      <div className="container">
        {eyebrow && <p className="eyebrow">{eyebrow}</p>}
        <h1 className="page-title">{title}</h1>
        {lead !== undefined && <Text as="p" className="section-lead" value={lead} hint="ページの説明文" />}
      </div>
    </section>
  );
}
