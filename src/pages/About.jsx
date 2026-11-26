import { site, about, timeline, skills } from '../content.js';
import { Text, Paragraphs, Media, ExternalButton, SectionHead, usePageTitle } from '../components/ui.jsx';
import { PageHeader, Timeline, SkillGrid } from '../components/blocks.jsx';

export default function About() {
  usePageTitle('経歴');
  return (
    <>
      <PageHeader eyebrow="ABOUT" title="経歴・自己紹介" lead={about.heading} />

      <section className="section section--top0">
        <div className="container about">
          <div className="about__photo">
            <Media src={site.avatar} alt={site.name} hint="プロフィール画像" ratio="4 / 5" />
            <Text as="p" className="hero__name" value={site.name} hint="名前" />
            <p className="small muted"><Text value={site.role} hint="肩書き" /> · <Text value={site.location} hint="拠点" /></p>
            <ExternalButton href={site.resumeUrl} variant="ghost">職務経歴書 ↗</ExternalButton>
          </div>
          <div className="about__body">
            <Paragraphs value={about.body} hint="経歴のストーリー、得意なこと、仕事で大切にしていることなどを書きます。" />
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHead eyebrow="VALUES" title="強み・大切にしていること" />
          <div className="grid grid--3">
            {about.values.map((v, i) => (
              <div key={i} className="card card--pad">
                <Text as="h3" className="card__title" value={v.title} hint={`強み ${i + 1}`} />
                <Text as="p" className="muted" value={v.description} hint="説明" />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHead eyebrow="CAREER" title="経歴" />
          <Timeline items={timeline} />
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHead eyebrow="EXPERTISE" title="専門領域・技術スタック" />
          <SkillGrid skills={skills} />
        </div>
      </section>
    </>
  );
}
