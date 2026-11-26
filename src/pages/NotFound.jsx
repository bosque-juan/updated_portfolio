import { ButtonLink, usePageTitle } from '../components/ui.jsx';

export default function NotFound() {
  usePageTitle('ページが見つかりません');
  return (
    <section className="section">
      <div className="container cta">
        <p className="eyebrow">404</p>
        <h1 className="page-title">ページが見つかりません</h1>
        <div className="btn-row btn-row--center"><ButtonLink to="/">トップへ戻る</ButtonLink></div>
      </div>
    </section>
  );
}
