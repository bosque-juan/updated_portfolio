import { projects } from '../content.js';
import { usePageTitle } from '../components/ui.jsx';
import { ProjectCard, PageHeader } from '../components/blocks.jsx';

export default function Projects() {
  usePageTitle('プロジェクト');
  return (
    <>
      <PageHeader eyebrow="PROJECTS" title="プロジェクト" lead="" />
      <section className="section section--top0">
        <div className="container grid grid--3">
          {projects.map((p, i) => <ProjectCard key={p.slug} p={p} index={i} />)}
        </div>
      </section>
    </>
  );
}
