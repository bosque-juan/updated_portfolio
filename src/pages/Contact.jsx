import { useState } from 'react';
import { site, socials } from '../content.js';
import { Text, ExternalButton, usePageTitle, isEmpty } from '../components/ui.jsx';
import { PageHeader } from '../components/blocks.jsx';

export default function Contact() {
  usePageTitle('お問い合わせ');
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [note, setNote] = useState('');
  const set = k => e => setForm({ ...form, [k]: e.target.value });

  // 送信先サーバーがないため、メールソフトを開いて送る仕組み（後でフォーム送信サービスに差し替え可能）
  const submit = e => {
    e.preventDefault();
    if (isEmpty(site.email)) { setNote('送信先メールアドレスが未設定です（content.js の site.email）。'); return; }
    const body = `お名前: ${form.name}\nメール: ${form.email}\n\n${form.message}`;
    window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(form.subject || 'お問い合わせ')}&body=${encodeURIComponent(body)}`;
    setNote('メールソフトが開きます。内容を確認して送信してください。');
  };

  return (
    <>
      <PageHeader eyebrow="CONTACT" title="お問い合わせ" lead="" />
      <section className="section section--top0">
        <div className="container contact">
          <form className="card card--pad form" onSubmit={submit}>
            <label>お名前<input required value={form.name} onChange={set('name')} autoComplete="name" /></label>
            <label>メールアドレス<input required type="email" value={form.email} onChange={set('email')} autoComplete="email" /></label>
            <label>件名<input value={form.subject} onChange={set('subject')} /></label>
            <label>内容<textarea required rows={6} value={form.message} onChange={set('message')} /></label>
            <button type="submit" className="btn btn--primary">送信する</button>
            {note && <p className="small muted" role="status">{note}</p>}
          </form>

          <div className="contact__side">
            <div className="card card--pad">
              <h3 className="card__title">メール</h3>
              {isEmpty(site.email) ? <p className="ph">メールアドレス</p> : <a href={`mailto:${site.email}`}>{site.email}</a>}
            </div>
            <div className="card card--pad">
              <h3 className="card__title">オンライン面談</h3>
              <p className="ph small">面談の案内文（所要時間・費用など）</p>
              <ExternalButton href={site.bookingUrl} variant="ghost">日程を予約する ↗</ExternalButton>
            </div>
            <div className="card card--pad">
              <h3 className="card__title">拠点</h3>
              <Text as="p" value={site.location} hint="拠点" />
            </div>
            <div className="card card--pad">
              <h3 className="card__title">SNS</h3>
              <ul className="link-list">
                {socials.map(s => (
                  <li key={s.label}>{isEmpty(s.url) ? <span className="ph">{s.label}</span> : <a href={s.url} target="_blank" rel="noreferrer">{s.label} ↗</a>}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
