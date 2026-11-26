import { site, services, process } from '../content.js';
import { Text, ButtonLink, ExternalButton, SectionHead, usePageTitle, isEmpty } from '../components/ui.jsx';
import { PageHeader } from '../components/blocks.jsx';

export default function Services() {
  usePageTitle('サービス');
  return (
    <>
      <PageHeader eyebrow="SERVICES" title="サービス" lead="" />

      <section className="section section--top0">
        <div className="container grid grid--3">
          {services.map((s, i) => (
            <div key={i} className="card card--pad service">
              <Text as="h3" className="card__title card__title--lg" value={s.title} hint={`サービス名 ${i + 1}`} />
              <Text as="p" className="service__price" value={s.price} hint="料金（例：〇〇円〜）" />
              <Text as="p" className="muted" value={s.description} hint="サービスの説明" />
              <ul className="check-list">
                {(isEmpty(s.features) ? ['含まれる内容', '含まれる内容', '含まれる内容'] : s.features).map((f, j) => (
                  <li key={j} className={isEmpty(s.features) ? 'ph' : ''}>{f}</li>
                ))}
              </ul>
              <p className="small muted">こんな方に：<Text value={s.bestFor} hint="対象となるお客様" /></p>
              <div className="btn-row"><ButtonLink to="/contact" variant="ghost">相談する</ButtonLink></div>
            </div>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHead eyebrow="PROCESS" title="ご依頼の流れ" />
          <ol className="process">
            {process.map((s, i) => (
              <li key={i} className="process__step">
                <span className="process__num">{String(i + 1).padStart(2, '0')}</span>
                <Text as="h3" className="card__title" value={s.title} hint="工程名" />
                <Text as="p" className="muted small" value={s.description} hint="この工程で行うこと" />
              </li>
            ))}
          </ol>
          <div className="btn-row btn-row--center">
            <ExternalButton href={site.bookingUrl}>無料相談を予約する ↗</ExternalButton>
          </div>
        </div>
      </section>
    </>
  );
}
