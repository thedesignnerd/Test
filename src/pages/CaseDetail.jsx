import CTABand from '../components/CTABand.jsx';
import Footer from '../components/Footer.jsx';
import { IconArrowOut } from '../components/Icons.jsx';
import { PROJECTS } from '../data.js';

export default function CaseDetailPage({ setRoute, id }) {
  const project = PROJECTS.find((p) => p.id === id) || PROJECTS[0];
  const next = PROJECTS.filter((p) => p.id !== project.id).slice(0, 2);

  return (
    <main className="page-enter">
      <section className="px-6 md:px-10 max-w-[1100px] mx-auto pt-2 pb-8">
        <h1 className="font-display font-extrabold text-5xl md:text-7xl leading-[1.02] tracking-tight mb-8">
          {project.name}
        </h1>
        <div className="placeholder-tile aspect-[16/9]" />
      </section>

      <section className="px-6 md:px-10 max-w-[1100px] mx-auto pt-10 pb-6 grid md:grid-cols-[240px,1fr] gap-10">
        <div>
          <h3 className="font-display font-extrabold text-lg">About this Project</h3>
        </div>
        <p className="text-[15px] leading-relaxed max-w-2xl">
          A short overview of the project's context, goals, and the role I played. Replace this with a proper brief.
        </p>
      </section>

      <section className="px-6 md:px-10 max-w-[1100px] mx-auto py-6 grid md:grid-cols-[240px,1fr] gap-10">
        <div>
          <h3 className="font-display font-extrabold text-lg">Challenge</h3>
        </div>
        <p className="text-[15px] leading-relaxed max-w-2xl">
          The core problem to solve, written from the user's perspective — what was in their way?
        </p>
      </section>

      <section className="px-6 md:px-10 max-w-[1100px] mx-auto py-6">
        <div className="grid md:grid-cols-[240px,1fr] gap-10 mb-8">
          <h3 className="font-display font-extrabold text-lg">Results</h3>
          <p className="text-[15px] leading-relaxed max-w-2xl">What shipped, and how we measured impact.</p>
        </div>
        <div className="grid md:grid-cols-2 gap-5">
          <div className="placeholder-tile aspect-[4/3]" />
          <div className="placeholder-tile aspect-[4/3]" />
          <div className="placeholder-tile aspect-[16/7] md:col-span-2" />
        </div>
      </section>

      <section className="px-6 md:px-10 max-w-[1100px] mx-auto pt-16 pb-20">
        <div className="flex items-center justify-between mb-8">
          <h2 className="font-display font-extrabold text-2xl md:text-3xl">What's next?</h2>
          <button onClick={() => setRoute({ name: 'case-studies' })} className="pill-btn">
            View All Case Studies
          </button>
        </div>
        <div className="grid md:grid-cols-2 gap-5 stagger">
          {next.map((p) => (
            <button
              key={p.id}
              onClick={() => setRoute({ name: 'case-detail', id: p.id })}
              className="text-left group"
            >
              <div className="placeholder-tile aspect-[4/3] group-hover:-translate-y-0.5 transition" />
              <div className="flex items-start justify-between mt-3">
                <div>
                  <p className="font-display font-bold">{p.name}</p>
                  <p className="text-muted text-sm">{p.summary}</p>
                </div>
                <span className="circle-arrow">
                  <IconArrowOut className="w-4 h-4" />
                </span>
              </div>
            </button>
          ))}
        </div>
      </section>

      <CTABand setRoute={setRoute} />
      <Footer setRoute={setRoute} />
    </main>
  );
}
