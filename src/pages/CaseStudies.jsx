import CTABand from '../components/CTABand.jsx';
import Footer from '../components/Footer.jsx';
import { IconArrowOut } from '../components/Icons.jsx';
import { PROJECTS } from '../data.js';

export default function CaseStudiesPage({ setRoute }) {
  return (
    <main className="page-enter">
      <section className="px-6 md:px-10 max-w-[1100px] mx-auto pt-2 pb-10">
        <p className="text-muted text-sm mb-4">Case Studies</p>
        <h1 className="font-display font-extrabold text-5xl md:text-7xl leading-[1.02] tracking-tight">
          Creating Solutions, One
          <br />
          Design at a Time
        </h1>
      </section>

      <section className="px-6 md:px-10 max-w-[1100px] mx-auto pb-20 stagger">
        {PROJECTS.map((p) => (
          <button
            key={p.id}
            onClick={() => setRoute({ name: 'case-detail', id: p.id })}
            className="block w-full text-left mb-12 group"
          >
            <div className="placeholder-tile aspect-[16/10] group-hover:-translate-y-0.5 transition-all" />
            <div className="flex items-start justify-between mt-4">
              <div>
                <p className="font-display font-bold text-xl">{p.name}</p>
                <p className="text-muted text-sm mt-1">{p.summary}</p>
              </div>
              <span className="circle-arrow">
                <IconArrowOut className="w-4 h-4" />
              </span>
            </div>
          </button>
        ))}
      </section>

      <CTABand setRoute={setRoute} />
      <Footer setRoute={setRoute} />
    </main>
  );
}
