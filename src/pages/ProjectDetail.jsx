import { Link, useParams } from 'react-router-dom';
import { projects } from '../content.js';
import { Text, Paragraphs, Tags, Media, ExternalButton, usePageTitle } from '../components/ui.jsx';
import NotFound from './NotFound.jsx';

export default function ProjectDetail() {
  const { slug } = useParams();
  const index = projects.findIndex(p => p.slug === slug);
  const p = projects[index];
  usePageTitle(p?.title || 'プロジェクト');
  if (!p) return <NotFound />;

  const prev = projects[index - 1], next = projects[index + 1];

  return (
    <article>
      <section className="page-header">
        <div className="container">
          <Link to="/projects" className="back small">← プロジェクト一覧</Link>
          <Text as="h1" className="page-title" value={p.title} hint={`プロジェクト名 ${index + 1}`} />
          <Text as="p" className="section-lead" value={p.summary} hint="プロジェクトの概要" />
        </div>
      </section>

      <section className="section section--top0">
        <div className="container">
          <Media src={p.image} alt={p.title} hint="メイン画像" ratio="16 / 8" />

          <div className="detail">
            <aside className="detail__meta card card--pad">
              <dl>
                <dt>期間</dt><Text as="dd" value={p.period} hint="期間" />
                <dt>担当</dt><Text as="dd" value={p.role} hint="担当範囲" />
                <dt>クライアント</dt><Text as="dd" value={p.client} hint="クライアント・所属" />
                <dt>技術</dt><dd><Tags items={p.tech} hint="技術" count={4} /></dd>
              </dl>
              <ExternalButton href={p.url} variant="ghost">サイト・リポジトリ ↗</ExternalButton>
            </aside>

            <div className="detail__body">
              <h2 className="detail__h">課題</h2>
              <Paragraphs value={p.challenge} hint="どんな課題・背景があったか。" />
              <h2 className="detail__h">取り組み</h2>
              <Paragraphs value={p.solution} hint="どのように設計・実装したか。工夫した点。" />
              <h2 className="detail__h">成果</h2>
              <Paragraphs value={p.result} hint="どんな成果が出たか（数字があると効果的）。" />
            </div>
          </div>

          <nav className="pager" aria-label="前後のプロジェクト">
            {prev ? <Link to={`/projects/${prev.slug}`}>← <Text value={prev.title} hint="前のプロジェクト" /></Link> : <span />}
            {next ? <Link to={`/projects/${next.slug}`}><Text value={next.title} hint="次のプロジェクト" /> →</Link> : <span />}
          </nav>
        </div>
      </section>
    </article>
  );
}
