import { Link, useParams } from 'react-router-dom';
import { posts } from '../content.js';
import { Text, Paragraphs, ExternalButton, usePageTitle } from '../components/ui.jsx';
import NotFound from './NotFound.jsx';

export default function Post() {
  const { slug } = useParams();
  const index = posts.findIndex(p => p.slug === slug);
  const p = posts[index];
  usePageTitle(p?.title || '発信');
  if (!p) return <NotFound />;

  return (
    <article>
      <section className="page-header">
        <div className="container container--narrow">
          <Link to="/writing" className="back small">← 発信一覧</Link>
          <p className="small muted"><Text value={p.type} hint="種類" /> · <Text value={p.date} hint="日付" /></p>
          <Text as="h1" className="page-title" value={p.title} hint={`タイトル ${index + 1}`} />
          <Text as="p" className="section-lead" value={p.excerpt} hint="概要" />
        </div>
      </section>
      <section className="section section--top0">
        <div className="container container--narrow prose">
          <Paragraphs value={p.body} hint="本文が入ります。段落は空行で区切れます。" />
          <div className="btn-row"><ExternalButton href={p.url} variant="ghost">元の記事・資料 ↗</ExternalButton></div>
        </div>
      </section>
    </article>
  );
}
