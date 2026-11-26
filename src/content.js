/**
 * ポートフォリオの内容はすべてこのファイルで編集します。
 * 空欄（''）のままにすると、画面には薄い「仮表示」が出ます。
 * 項目を増やしたいときは、配列の要素をコピーして追加してください。
 */

/* ---------- 基本情報 ---------- */
export const site = {
  name: '',          // 名前（例：山田 太郎）
  nameEn: '',        // 英語表記の名前（ロゴなどに使用）
  role: '',          // 肩書き（例：フルスタックAIエンジニア）
  tagline: '',       // キャッチコピー（一言）
  intro: '',         // ヒーロー下の短い紹介文（1〜2文）
  avatar: '',        // プロフィール画像のパス（例：/images/avatar.jpg　※ public フォルダに置く）
  location: '',      // 拠点（例：東京）
  email: '',         // 連絡先メールアドレス
  bookingUrl: '',    // 面談予約ページのURL（Googleカレンダー等）
  resumeUrl: '',     // 履歴書・職務経歴書のURL（任意）
  showServices: true, // 「サービス」ページを表示するか（転職目的なら false）
};

/* ---------- 実績の数字（3〜4個がおすすめ） ---------- */
export const stats = [
  { value: '', label: '' }, // 例：{ value: '20+', label: '年の経験' }
  { value: '', label: '' },
  { value: '', label: '' },
  { value: '', label: '' },
];

/* ---------- 現在の取り組み ---------- */
export const now = {
  title: '',
  description: '',
  tags: [],          // 例：['LLM', 'RAG', 'Agents']
  url: '',
  image: '',
};

/* ---------- プロジェクト ---------- */
// featured: true のものがトップページに表示されます（3件まで推奨）
export const projects = [
  {
    slug: 'project-1',   // URLに使う英数字（重複不可）
    featured: true,
    title: '',
    summary: '',        // 一覧に出る1〜2文の概要
    period: '',         // 期間（例：2023〜2024）
    role: '',           // 担当（例：テックリード / 設計・実装）
    client: '',         // クライアント・所属（任意）
    tech: [],           // 使用技術
    image: '',
    challenge: '',      // 課題
    solution: '',       // 取り組み・解決策
    result: '',         // 成果（数字があると効果的）
    url: '',            // 公開URL・リポジトリ（任意）
  },
  { slug: 'project-2', featured: true, title: '', summary: '', period: '', role: '', client: '', tech: [], image: '', challenge: '', solution: '', result: '', url: '' },
  { slug: 'project-3', featured: true, title: '', summary: '', period: '', role: '', client: '', tech: [], image: '', challenge: '', solution: '', result: '', url: '' },
  { slug: 'project-4', featured: false, title: '', summary: '', period: '', role: '', client: '', tech: [], image: '', challenge: '', solution: '', result: '', url: '' },
  { slug: 'project-5', featured: false, title: '', summary: '', period: '', role: '', client: '', tech: [], image: '', challenge: '', solution: '', result: '', url: '' },
  { slug: 'project-6', featured: false, title: '', summary: '', period: '', role: '', client: '', tech: [], image: '', challenge: '', solution: '', result: '', url: '' },
];

/* ---------- 専門領域・技術スタック ---------- */
export const skills = [
  { area: '', description: '', items: [] }, // 例：{ area: 'AI / 機械学習', items: ['PyTorch', 'LLM', 'RAG'] }
  { area: '', description: '', items: [] },
  { area: '', description: '', items: [] },
  { area: '', description: '', items: [] },
];

/* ---------- 進め方（工程） ---------- */
export const process = [
  { title: '', description: '' }, // 例：{ title: '要件定義', description: '...' }
  { title: '', description: '' },
  { title: '', description: '' },
  { title: '', description: '' },
  { title: '', description: '' },
];

/* ---------- 経歴（新しい順） ---------- */
export const timeline = [
  { period: '', title: '', org: '', description: '' }, // 例：{ period: '2020〜現在', title: 'CTO', org: '株式会社〇〇', ... }
  { period: '', title: '', org: '', description: '' },
  { period: '', title: '', org: '', description: '' },
  { period: '', title: '', org: '', description: '' },
  { period: '', title: '', org: '', description: '' },
];

/* ---------- 自己紹介（Aboutページ） ---------- */
export const about = {
  heading: '',
  body: '',          // 段落は空行（\n\n）で区切れます
  values: [          // 大切にしていること・強み
    { title: '', description: '' },
    { title: '', description: '' },
    { title: '', description: '' },
  ],
};

/* ---------- 発信（記事・登壇・OSS） ---------- */
export const posts = [
  { slug: 'post-1', type: '', title: '', date: '', excerpt: '', body: '', url: '' }, // type 例：記事 / 登壇 / OSS
  { slug: 'post-2', type: '', title: '', date: '', excerpt: '', body: '', url: '' },
  { slug: 'post-3', type: '', title: '', date: '', excerpt: '', body: '', url: '' },
];

/* ---------- サービス（site.showServices が true のとき表示） ---------- */
export const services = [
  { title: '', description: '', price: '', features: [], bestFor: '' },
  { title: '', description: '', price: '', features: [], bestFor: '' },
  { title: '', description: '', price: '', features: [], bestFor: '' },
];

/* ---------- SNS・外部リンク ---------- */
export const socials = [
  { label: 'GitHub', url: '' },
  { label: 'LinkedIn', url: '' },
  { label: 'X', url: '' },
  { label: 'Zenn / Qiita', url: '' },
];
