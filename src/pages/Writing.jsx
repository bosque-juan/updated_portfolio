import { posts } from '../content.js';
import { usePageTitle } from '../components/ui.jsx';
import { PageHeader, PostList } from '../components/blocks.jsx';

export default function Writing() {
  usePageTitle('発信');
  return (
    <>
      <PageHeader eyebrow="WRITING" title="発信" lead="" />
      <section className="section section--top0">
        <div className="container"><PostList posts={posts} /></div>
      </section>
    </>
  );
}
