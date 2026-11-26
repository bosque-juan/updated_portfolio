import { site, stats, now, projects, skills, process, timeline, posts } from '../content.js';
import { Text, Tags, Media, ExternalButton, ButtonLink, SectionHead, usePageTitle } from '../components/ui.jsx';
import { ProjectCard, SkillGrid, Timeline, PostList } from '../components/blocks.jsx';

export default function Home() {
  usePageTitle('');
  const featured = projects.filter(p => p.featured).slice(0, 3);

  return (
    <>
      {/* 1. ヒーロー */}
      <section className="hero">
        <div className="container hero__inner">
          <div className="hero__text">
            <Text as="p" className="eyebrow" value={site.role} hint="肩書き（例：フルスタックAIエンジニア）" />
            <h1 className="hero__title"><Text value={site.tagline} hint="キャッチコピーが入ります" /></h1>
            <Text as="p" className="hero__lead" value={site.intro} hint="あなたが何者で、何を提供できるかを1〜2文で紹介します。" />
            <div className="btn-row">
              <ButtonLink to="/projects">プロジェクトを見る</ButtonLink>
              <ButtonLink to="/contact" variant="ghost">相談する</ButtonLink>
            </div>
          </div>
          <div className="hero__visual">
            <Media src={site.avatar} alt={site.name} hint="プロフィール画像" ratio="1 / 1" className="avatar" />
            <Text as="p" className="hero__name" value={site.name} hint="名前" />
          </div>
        </div>
      </section>

      {/* 2. 実績の数字 */}
      <section className="section section--tight">
        <div className="container">
          <dl className="stats">
            {stats.map((s, i) => (
              <div key={i} className="stat">
                <Text as="dt" className="stat__value" value={s.value} hint="00+" />
                <Text as="dd" className="stat__label" value={s.label} hint="指標の説明" />
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* 3. 現在の取り組み */}
      <section className="section">
        <div className="container">
          <SectionHead eyebrow="NOW" title="現在の取り組み" />
          <div className="card now">
            <Media src={now.image} alt={now.title} hint="取り組みの画像・スクリーンショット" />
            <div className="card__body card--pad">
              <Text as="h3" className="card__title card__title--lg" value={now.title} hint="取り組みの名前" />
              <Text as="p" className="muted" value={now.description} hint="何を、なぜ作っているのか。" />
              <Tags items={now.tags} hint="キーワード" />
              <div className="btn-row"><ExternalButton href={now.url} variant="ghost">詳しく見る ↗</ExternalButton></div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. 代表プロジェクト */}
      <section className="section">
        <div className="container">
          <SectionHead eyebrow="PROJECTS" title="代表プロジェクト" action={<ButtonLink to="/projects" variant="text">すべて見る →</ButtonLink>} />
          <div className="grid grid--3">
            {featured.map((p, i) => <ProjectCard key={p.slug} p={p} index={i} />)}
          </div>
        </div>
      </section>

      {/* 5. 専門領域 */}
      <section className="section">
        <div className="container">
          <SectionHead eyebrow="EXPERTISE" title="専門領域・技術スタック" />
          <SkillGrid skills={skills} />
        </div>
      </section>

      {/* 6. 進め方 */}
      <section className="section">
        <div className="container">
          <SectionHead eyebrow="PROCESS" title="進め方" />
          <ol className="process">
            {process.map((s, i) => (
              <li key={i} className="process__step">
                <span className="process__num">{String(i + 1).padStart(2, '0')}</span>
                <Text as="h3" className="card__title" value={s.title} hint="工程名" />
                <Text as="p" className="muted small" value={s.description} hint="この工程で行うこと" />
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 7. 経歴（抜粋） */}
      <section className="section">
        <div className="container">
          <SectionHead eyebrow="CAREER" title="経歴" action={<ButtonLink to="/about" variant="text">詳しく見る →</ButtonLink>} />
          <Timeline items={timeline} limit={3} />
        </div>
      </section>

      {/* 8. 発信 */}
      <section className="section">
        <div className="container">
          <SectionHead eyebrow="WRITING" title="発信" action={<ButtonLink to="/writing" variant="text">すべて見る →</ButtonLink>} />
          <PostList posts={posts.slice(0, 3)} />
        </div>
      </section>

      {/* 9. お問い合わせ */}
      <section className="section">
        <div className="container">
          <div className="cta">
            <h2 className="section-title">お気軽にご相談ください</h2>
            <p className="ph">問い合わせを促す一文が入ります。</p>
            <div className="btn-row btn-row--center">
              <ButtonLink to="/contact">お問い合わせ</ButtonLink>
              <ExternalButton href={site.bookingUrl} variant="ghost">面談を予約する ↗</ExternalButton>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
