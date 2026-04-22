import Footer from '../components/Footer.jsx';
import { IconArrowOut } from '../components/Icons.jsx';
import { INSIGHTS, MORE_INSIGHTS } from '../data.js';

export default function InsightsPage({ setRoute }) {
  return (
    <main className="page-enter">
      <section className="px-6 md:px-10 max-w-[1100px] mx-auto pt-2 pb-14">
        <p className="text-muted text-sm mb-4">Insights</p>
        <h1 className="font-display font-extrabold text-5xl md:text-6xl leading-[1.04] tracking-tight">
          Thoughts on design,
          <br />
          product thinking, and
          <br />
          ideas worth sharing.
        </h1>
      </section>

      <section className="px-6 md:px-10 max-w-[1100px] mx-auto mb-16">
        <h2 className="font-display font-extrabold text-2xl md:text-3xl mb-6">Featured</h2>
        <button className="grid grid-cols-[1fr,1fr] gap-8 md:gap-10 items-start w-full text-left group">
          <div className="placeholder-tile aspect-[4/3] group-hover:-translate-y-0.5 transition" />
          <div>
            <p className="font-display font-bold text-xl">Topic</p>
            <p className="text-muted text-sm mt-1">Summary of the featured insight — a short abstract on what the piece covers.</p>
            <div className="flex justify-end mt-6">
              <span className="circle-arrow">
                <IconArrowOut className="w-4 h-4" />
              </span>
            </div>
          </div>
        </button>
      </section>

      <section className="px-6 md:px-10 max-w-[1100px] mx-auto mb-20">
        <h2 className="font-display font-extrabold text-2xl md:text-3xl mb-6">Latest</h2>
        <div className="grid md:grid-cols-3 gap-6 stagger">
          {INSIGHTS.map((i) => (
            <button key={i.id} className="text-left group">
              <div className="placeholder-tile aspect-[4/5] mb-4 group-hover:-translate-y-0.5 transition" />
              <p className="font-display font-bold text-lg">{i.topic}</p>
              <p className="text-muted text-sm mt-1">{i.summary}</p>
            </button>
          ))}
        </div>
      </section>

      <section className="px-6 md:px-10 max-w-[1100px] mx-auto mb-24">
        <h2 className="font-display font-extrabold text-2xl md:text-3xl mb-6">More like this?</h2>
        <div className="divide-y divide-line">
          {MORE_INSIGHTS.map((m, i) => (
            <button key={i} className="w-full grid md:grid-cols-[220px,1fr] gap-4 py-5 text-left hover:pl-2 transition-all">
              <div>
                <p className="font-display font-bold">{m.topic}</p>
                <p className="text-muted text-sm">{m.date}</p>
              </div>
              <p className="text-muted text-sm self-center">{m.summary}</p>
            </button>
          ))}
        </div>
      </section>

      <Footer setRoute={setRoute} />
    </main>
  );
}
